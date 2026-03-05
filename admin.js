// Simple admin password
const ADMIN_PASS = '1234';

const loginPage = document.getElementById('login-page');
const dashboard = document.getElementById('admin-dashboard');
const loginBtn = document.getElementById('login-btn');
const logoutBtn = document.getElementById('logout-btn');

loginBtn.addEventListener('click', () => {
  const pass = document.getElementById('admin-pass').value;
  if(pass === ADMIN_PASS){
    loginPage.style.display = 'none';
    dashboard.style.display = 'flex';
    renderDashboard();
  } else {
    alert('Wrong password!');
  }
});

logoutBtn.addEventListener('click', () => {
  dashboard.style.display = 'none';
  loginPage.style.display = 'flex';
});

// Sidebar navigation
document.querySelectorAll('.aside-item[data-sec]').forEach(item=>{
  item.addEventListener('click',()=>{
    document.querySelectorAll('.aside-item').forEach(i=>i.classList.remove('active'));
    item.classList.add('active');
    const sec = item.dataset.sec;
    document.querySelectorAll('.panel-sec').forEach(p=>p.classList.remove('active'));
    document.getElementById(`${sec}-panel`).classList.add('active');
    document.getElementById('admin-top-title').textContent = sec.charAt(0).toUpperCase() + sec.slice(1);
    if(sec==='manage') renderVideoList();
  })
})

// Upload video
document.getElementById('upload-video-btn').addEventListener('click',()=>{
  const title = document.getElementById('video-title').value.trim();
  const url = document.getElementById('video-url').value.trim();
  if(!title || !url) return alert('Fill all fields!');
  let vids = JSON.parse(localStorage.getItem('videos') || '[]');
  vids.push({title, url, views:0, featured:false});
  localStorage.setItem('videos', JSON.stringify(vids));
  document.getElementById('video-title').value='';
  document.getElementById('video-url').value='';
  renderDashboard();
  alert('Video uploaded!');
})

// Dashboard stats
function renderDashboard(){
  const vids = JSON.parse(localStorage.getItem('videos')||'[]');
  document.getElementById('total-videos').textContent = vids.length;
  document.getElementById('total-views').textContent = vids.reduce((a,b)=>a+(b.views||0),0);
  renderVideos(); // update main page if open
}

// Manage video list
function renderVideoList(){
  const container = document.getElementById('video-list');
  const vids = JSON.parse(localStorage.getItem('videos')||'[]');
  container.innerHTML = '';
  vids.forEach((v,i)=>{
    const div = document.createElement('div');
    div.className = 'aform';
    div.innerHTML = `
      <h3>${v.title}</h3>
      <video src="${v.url}" controls style="width:100%;margin-bottom:8px;"></video>
      <button class="btn btn-p" onclick="featureVideo(${i})">${v.featured?'Unfeature':'Feature'}</button>
      <button class="btn btn-d" onclick="removeVideo(${i})">Remove</button>
    `;
    container.appendChild(div);
  });
}

window.featureVideo = function(i){
  let vids = JSON.parse(localStorage.getItem('videos')||'[]');
  vids[i].featured = !vids[i].featured;
  localStorage.setItem('videos', JSON.stringify(vids));
  renderVideoList();
  renderDashboard();
}

window.removeVideo = function(i){
  let vids = JSON.parse(localStorage.getItem('videos')||'[]');
  vids.splice(i,1);
  localStorage.setItem('videos', JSON.stringify(vids));
  renderVideoList();
  renderDashboard();
}