// Load videos from localStorage
const videoGrid = document.getElementById('video-grid');
let videos = JSON.parse(localStorage.getItem('videos') || '[]');

function renderVideos() {
  videoGrid.innerHTML = '';
  videos.forEach((vid, index) => {
    const div = document.createElement('div');
    div.className = 'vcard';
    div.innerHTML = `
      <div class="vcard-thumbs">
        <video class="vthumb" src="${vid.url}" controls onclick="incrementView(${index})"></video>
      </div>
      <div class="vcard-body">
        <div class="vtitle">${vid.title}</div>
        <div class="vmeta">
          <div class="vmeta-item">Views: <span>${vid.views || 0}</span></div>
          ${vid.featured ? '<div class="vfeatured-badge">Featured</div>' : ''}
        </div>
      </div>
    `;
    videoGrid.appendChild(div);
  });
}

function incrementView(index) {
  videos[index].views = (videos[index].views || 0) + 1;
  localStorage.setItem('videos', JSON.stringify(videos));
  renderVideos();
}

renderVideos();