const byId = id => document.getElementById(id);
const grid = byId('userGrid'), search = byId('searchInput'), sort = byId('sortBtn');
const error = byId('error'), loading = byId('loading');
let users = [], ascending = true;
const themeKey = 'directory.theme';
try {
  const saved = localStorage.getItem(themeKey) || localStorage.getItem('theme');
  document.documentElement.dataset.theme = saved === 'dark' ? 'dark' : 'light';
} catch {}
byId('themeToggle').onclick = () => {
  const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = theme;
  try {localStorage.setItem(themeKey,theme);} catch {}
};

function field(card,label,value,href) {
  const line = document.createElement('p');
  const name = document.createElement('strong');
  name.textContent = label + ': ';
  const text = document.createElement(href ? 'a' : 'span');
  text.textContent = value || '—';
  if (href) {
    text.href = href;
    if (href.startsWith('https:')) { text.target = '_blank'; text.rel = 'noopener noreferrer'; }
  }
  line.append(name,text);
  card.append(line);
}
function render() {
  const q = search.value.toLowerCase().trim();
  const visible = users.filter(u=>[u.name,u.username,u.email].some(s=>s.toLowerCase().includes(q)))
    .sort((a,b)=>a.name.localeCompare(b.name)*(ascending ? 1 : -1));
  grid.replaceChildren();
  if (!visible.length) {grid.textContent = 'No users found matching your search.'; return;}
  for (const user of visible) {
    const card = document.createElement('article');
    card.className = 'card';
    const title = document.createElement('h3');
    title.textContent = user.name;
    card.append(title);
    field(card,'Username','@'+user.username);
    field(card,'Email',user.email,/^[\w.+-]+@[\w.-]+$/.test(user.email) ? 'mailto:'+user.email : '');
    field(card,'Phone',user.phone);
    field(card,'Company',user.company?.name);
    field(card,'Website',user.website,/^[a-z0-9.-]+\.[a-z]{2,}$/i.test(user.website) ? 'https://'+user.website : '');
    grid.append(card);
  }
}
search.oninput = render;
sort.onclick = () => {
  ascending = !ascending;
  sort.textContent = ascending ? 'Sort: A-Z' : 'Sort: Z-A';
  render();
};

async function loadUsers() {
  const controller = new AbortController();
  const timer = setTimeout(()=>controller.abort(),9000);
  loading.classList.remove('hidden');
  grid.classList.add('hidden');
  error.classList.add('hidden');
  try {
    const res = await fetch('https://jsonplaceholder.typicode.com/users',{signal:controller.signal});
    if (!res.ok) throw Error();
    const data = await res.json();
    users = data.filter(u=>u && [u.name,u.username,u.email].every(v=>typeof v==='string'));
    if (!users.length) throw Error();
    render();
    grid.classList.remove('hidden');
  } catch {
    error.textContent = 'The user list could not be loaded. ';
    const retry = document.createElement('button');
    retry.className = 'btn';
    retry.textContent = 'Retry';
    retry.onclick = loadUsers;
    error.append(retry);
    error.classList.remove('hidden');
  } finally {
    clearTimeout(timer);
    loading.classList.add('hidden');
  }
}
loadUsers();
