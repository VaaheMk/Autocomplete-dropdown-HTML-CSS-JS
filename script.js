const input = document.getElementById('search');
const dropdown = document.getElementById('dropdown');
let data = [];


fetch('https://jsonplaceholder.typicode.com/posts?_limit=35')
  .then(res => res.json())
  .then(json => data = json);

function render() {
  const value = input.value.toLowerCase();
  const filters = data.filter(d => d.title.toLowerCase().includes(value));
  dropdown.innerHTML = '';

  if (filters.length > 0) {
    filters.forEach(d => {
      const div = document.createElement('div');
      div.className = 'item';
      div.textContent = d.title.length > 50 ? d.title.slice(0, 50) + '...' : d.title;
      div.title = d.title; 

      div.onclick = () => {
        input.value = d.title;
        dropdown.classList.remove('show');
      };

      dropdown.appendChild(div);
    });
  } else {
    const div = document.createElement('div');
    div.className = 'no-result';
    div.textContent = 'No results found';
    dropdown.appendChild(div);
  }

  dropdown.classList.add('show');
}

// Hide dropdown
function hideDropdown() {
  dropdown.classList.remove('show');
}

input.addEventListener('input', render);
input.addEventListener('click', render);
document.addEventListener('click', e => {
  if (!input.contains(e.target) && !dropdown.contains(e.target)) {
    hideDropdown();
  }
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') hideDropdown();
});
