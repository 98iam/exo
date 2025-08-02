function generateStrongPassword() {
  const length = 16;
  const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+~`|}{[]:;?><,./-=";
  let password = "";
  for (let i = 0, n = charset.length; i < length; ++i) {
    password += charset.charAt(Math.floor(Math.random() * n));
  }
  return password;
}

function addSuggestionButton(passwordField) {
  const suggestButton = document.createElement('button');
  suggestButton.textContent = 'Suggest';
  suggestButton.classList.add('suggest-password-button');
  suggestButton.type = 'button'; // Prevent form submission

  // Insert the button after the password field
  passwordField.parentNode.insertBefore(suggestButton, passwordField.nextSibling);

  suggestButton.addEventListener('click', () => {
    const newPassword = generateStrongPassword();
    passwordField.value = newPassword;
  });
}

const passwordFields = document.querySelectorAll('input[type="password"]');
passwordFields.forEach(addSuggestionButton);

// Also handle dynamically added password fields
const observer = new MutationObserver(mutations => {
  mutations.forEach(mutation => {
    mutation.addedNodes.forEach(node => {
      if (node.nodeType === 1 && node.matches('input[type="password"]')) {
        addSuggestionButton(node);
      }
      if (node.nodeType === 1) {
        node.querySelectorAll('input[type="password"]').forEach(addSuggestionButton);
      }
    });
  });
});

observer.observe(document.body, { childList: true, subtree: true });
