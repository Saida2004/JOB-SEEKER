const seekerForm = document.getElementById('seekerForm');
const profilesDiv = document.getElementById('profiles');
const searchInput = document.getElementById('search');

let profiles = [];

seekerForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const skills = document.getElementById('skills').value;
  const pitch = document.getElementById('pitch').value;

  const profile = { name, email, skills, pitch };
  profiles.push(profile);
  renderProfiles(profiles);

  seekerForm.reset();
});

searchInput.addEventListener('input', () => {
  const query = searchInput.value.toLowerCase();
const filtered = profiles.filter(p => p.skills.toLowerCase().includes(query));

  renderProfiles(filtered);
});

function renderProfiles(list) {
  profilesDiv.innerHTML = '';
  list.forEach(profile => {
    const card = document.createElement('div');
    card.className = 'profile-card';
    card.innerHTML = `
      <h3>${profile.name}</h3>
      <p><strong>Email:</strong> <a href="mailto:${profile.email}">${profile.email}</a></p>
      <p><strong>Skills:</strong> ${profile.skills}</p>
      <p>${profile.pitch}</p>
    `;
    profilesDiv.appendChild(card);
  });
}