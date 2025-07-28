document.addEventListener('DOMContentLoaded', () => {
  const wordInput = document.getElementById('wordInput');
  const addWordBtn = document.getElementById('addWord');
  const blockedWordsList = document.getElementById('blockedWords');

  // Load blocked words from storage and display them
  chrome.storage.sync.get('blockedWords', (data) => {
    const blockedWords = data.blockedWords || [];
    blockedWords.forEach(word => addWordToDOM(word));
  });

  addWordBtn.addEventListener('click', () => {
    const newWord = wordInput.value.trim();
    if (newWord) {
      chrome.storage.sync.get('blockedWords', (data) => {
        const blockedWords = data.blockedWords || [];
        if (!blockedWords.includes(newWord)) {
          blockedWords.push(newWord);
          chrome.storage.sync.set({ blockedWords }, () => {
            addWordToDOM(newWord);
            wordInput.value = '';
          });
        }
      });
    }
  });

  function addWordToDOM(word) {
    const li = document.createElement('li');
    li.textContent = word;
    const removeBtn = document.createElement('button');
    removeBtn.textContent = 'Remove';
    removeBtn.addEventListener('click', () => {
      chrome.storage.sync.get('blockedWords', (data) => {
        const blockedWords = data.blockedWords || [];
        const newBlockedWords = blockedWords.filter(w => w !== word);
        chrome.storage.sync.set({ blockedWords: newBlockedWords }, () => {
          li.remove();
        });
      });
    });
    li.appendChild(removeBtn);
    blockedWordsList.appendChild(li);
  }
});
