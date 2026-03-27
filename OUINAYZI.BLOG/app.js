const API_BASE = "https://crudcrud.com/api/f721ff4b66b64805b484032cdb250c16";

// STATE
let posts = [];
let users = {};
let currentUser = localStorage.getItem('ob_currentUser');

function setLoading(isLoading) {
  document.getElementById('loader').style.display = isLoading ? 'flex' : 'none';
}

// STARS
const starContainer = document.getElementById('stars-container');
for (let i=0; i<150; i++) {
  const star = document.createElement('div');
  star.className = 'star';
  star.style.left = `${Math.random()*100}vw`;
  star.style.top = `${Math.random()*100}vh`;
  star.style.animationDelay = `${Math.random()*3}s`;
  starContainer.appendChild(star);
}

// NETWORK SYNC
async function syncFromNetwork() {
  setLoading(true);
  try {
    const [pRes, uRes] = await Promise.all([
      fetch(`${API_BASE}/posts`),
      fetch(`${API_BASE}/users`)
    ]);
    
    if (pRes.ok) {
        const data = await pRes.json();
        posts = data.reverse();
    }
    if (uRes.ok) {
        const uData = await uRes.json();
        users = {};
        uData.forEach(u => users[u.username] = u);
    }
  } catch(e) {
    console.warn("Network fetch failed. Is the API alive?", e);
  }
  setLoading(false);
}

// STARTUP
window.onload = async () => {
  await syncFromNetwork();
  updateNav();
  navigate('home');
};

// ROUTING & AUTH UI
function navigate(viewId) {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
  
  const targetView = document.getElementById(`view-${viewId}`);
  if(targetView) targetView.classList.add('active');
  
  const link = document.getElementById(`link-${viewId}`);
  if(link) link.classList.add('active');

  if (viewId === 'profile') loadProfile();
  if (viewId === 'home') renderHome();
  if (viewId === 'articles') renderArticles();
  if (viewId === 'astrophotography') renderPhotos();
}

function updateNav() {
  const navLinks = document.getElementById('main-nav-links');
  navLinks.innerHTML = `
    <a href="#" id="link-home" onclick="navigate('home')">Home</a>
    <a href="#" id="link-articles" onclick="navigate('articles')">Articles</a>
    <a href="#" id="link-astrophotography" onclick="navigate('astrophotography')">Astrophotography</a>
  `;
  if (currentUser) {
    navLinks.innerHTML += `
      <a href="#" id="link-create" onclick="navigate('create')" style="color: var(--accent-purple);">Create Post</a>
      <a href="#" id="link-profile" onclick="navigate('profile')">Profile</a>
      <a href="#" onclick="logout()">Logout</a>
    `;
  } else {
    navLinks.innerHTML += `<a href="#" id="link-auth" onclick="navigate('auth')">Login / Register</a>`;
  }
}

// AUTH LOGIC
let isRegistering = true;
window.toggleAuthMode = function() {
  isRegistering = !isRegistering;
  document.getElementById('auth-title').innerText = isRegistering ? "Join the Cosmos" : "Welcome Back";
  document.getElementById('auth-submit-btn').innerText = isRegistering ? "Register" : "Login";
  document.getElementById('auth-toggle-text').innerText = isRegistering ? "Already have an account?" : "Don't have an account?";
  document.querySelector('#auth-toggle-text + a').innerText = isRegistering ? "Login here" : "Register here";
  document.getElementById('auth-error').style.display = 'none';
}

window.handleAuth = async function(e) {
  e.preventDefault();
  const u = document.getElementById('auth-username').value.trim();
  const p = document.getElementById('auth-password').value;
  const err = document.getElementById('auth-error');

  if (p.length < 8) { err.innerText = "Password must be at least 8 characters."; err.style.display = 'block'; return; }

  setLoading(true);
  try {
      if (isRegistering) {
        if (users[u]) { err.innerText = "Username already exists."; err.style.display = 'block'; setLoading(false); return; }
        const newUser = { username: u, password: p, bio: "", profilePic: null };
        const res = await fetch(`${API_BASE}/users`, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(newUser)
        });
        const savedUser = await res.json();
        users[u] = savedUser;
      } else {
        if (!users[u] || users[u].password !== p) { 
            err.innerText = "Invalid username or password."; err.style.display = 'block'; setLoading(false); return; 
        }
      }
      
      localStorage.setItem('ob_currentUser', u);
      currentUser = u;
      updateNav();
      document.getElementById('auth-username').value = '';
      document.getElementById('auth-password').value = '';
      navigate('profile');
  } catch (error) {
      err.innerText = "System error checking network."; err.style.display = 'block';
  }
  setLoading(false);
}

window.logout = function() {
  localStorage.removeItem('ob_currentUser');
  currentUser = null;
  updateNav();
  navigate('home');
}

// PROFILE LOGIC
let isEditingProfile = false;
function loadProfile() {
  const me = users[currentUser];
  if(!me) return navigate('home');

  document.getElementById('profile-username').innerText = me.username;
  document.getElementById('profile-bio-display').innerText = me.bio || "No description provided yet.";
  document.getElementById('profile-bio-input').value = me.bio || "";
  
  const svgFallback = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='100'><rect width='100' height='100' fill='%237a28cb'/><text x='50' y='50' font-size='40' text-anchor='middle' alignment-baseline='middle' fill='white'>?</text></svg>";
  document.getElementById('profile-img').src = me.profilePic || svgFallback;

  const myPosts = posts.filter(p => p.author === currentUser);
  document.getElementById('user-posts-container').innerHTML = myPosts.length 
      ? myPosts.map(createCard).join('') 
      : `<p style="color:var(--text-muted); text-align:center;">You haven't posted anything yet.</p>`;
}

window.toggleEditProfile = function() {
  isEditingProfile = !isEditingProfile;
  document.getElementById('profile-bio-display').style.display = isEditingProfile ? 'none' : 'block';
  document.getElementById('profile-edit-form').style.display = isEditingProfile ? 'block' : 'none';
  document.getElementById('upload-btn-label').style.display = isEditingProfile ? 'block' : 'none';
  document.getElementById('toggle-edit-btn').innerText = isEditingProfile ? 'Cancel' : 'Edit Profile';
}

window.saveProfile = async function() {
  setLoading(true);
  const me = users[currentUser];
  me.bio = document.getElementById('profile-bio-input').value;
  
  const payload = {...me};
  delete payload._id; // Required by CrudCrud PUT
  
  await fetch(`${API_BASE}/users/${me._id}`, {
      method: 'PUT',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(payload)
  });
  
  setLoading(false);
  toggleEditProfile();
  loadProfile();
}

window.handleProfilePic = function(e) {
  const file = e.target.files[0];
  if(!file) return;
  const reader = new FileReader();
  reader.onload = async function(evt) {
    document.getElementById('profile-img').src = evt.target.result;
    
    // Save to server
    setLoading(true);
    const me = users[currentUser];
    me.profilePic = evt.target.result;
    const payload = {...me};
    delete payload._id;
    await fetch(`${API_BASE}/users/${me._id}`, {
        method: 'PUT',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(payload)
    });
    setLoading(false);
  }
  reader.readAsDataURL(file);
}


// POST CREATION
window.togglePostFields = function() {
  const type = document.getElementById('post-type').value;
  document.getElementById('fields-article').style.display = type === 'article' ? 'block' : 'none';
  document.getElementById('fields-astrophoto').style.display = type === 'astrophoto' ? 'block' : 'none';
  
  if (type === 'article') {
     document.getElementById('article-excerpt').required = true;
     document.getElementById('photo-file').required = false;
  } else {
     document.getElementById('article-excerpt').required = false;
     document.getElementById('photo-file').required = true;
  }
}

function getBase64(file) {
  return new Promise((resolve) => {
    if(!file) return resolve(null);
    const r = new FileReader();
    r.onload = e => resolve(e.target.result);
    r.readAsDataURL(file);
  });
}

window.handleCreatePost = async function(e) {
  e.preventDefault();
  const type = document.getElementById('post-type').value;
  
  // Note: CrudCrud drops payload over ~100kb usually! But we'll push limits since this is a prototype.
  const newPost = {
    type: type,
    title: document.getElementById('post-title').value,
    author: currentUser,
    date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
    likes: 0, dislikes: 0, comments: []
  };

  setLoading(true);

  if (type === 'article') {
    newPost.excerpt = document.getElementById('article-excerpt').value;
    newPost.content = document.getElementById('article-content').value;
    
    const thumbFile = document.getElementById('article-thumb').files[0];
    const inlineFile = document.getElementById('article-inline-img').files[0];
    
    if(thumbFile) newPost.imageUrl = await getBase64(thumbFile);
    if(inlineFile) newPost.inlineImage = await getBase64(inlineFile);

  } else {
    newPost.description = document.getElementById('photo-details').value;
    const photoFile = document.getElementById('photo-file').files[0];
    if(photoFile) newPost.imageUrl = await getBase64(photoFile);
  }

  try {
      const res = await fetch(`${API_BASE}/posts`, {
         method: 'POST',
         headers: { 'Content-Type': 'application/json' },
         body: JSON.stringify(newPost)
      });
      const savedPost = await res.json();
      posts.unshift(savedPost); // Add to front
      
      document.getElementById('create-post-form').reset();
      alert("Post published to the universe network!");
      navigate(type === 'article' ? 'articles' : 'astrophotography');
  } catch (error) {
      alert("Failed to upload via network. Payload might be too large.");
  }
  
  setLoading(false);
}

// RENDERING VIEWS
function renderHome() {
  const arts = posts.filter(p => p.type === 'article');
  const photos = posts.filter(p => p.type === 'astrophoto');
  document.getElementById('home-article').innerHTML = arts.length ? `<h3 style="margin-bottom:1.5rem">📖 Latest Article</h3>` + createCard(arts[0]) : '';
  document.getElementById('home-photo').innerHTML = photos.length ? `<h3 style="margin-bottom:1.5rem">📸 Latest Astrophoto</h3>` + createCard(photos[0]) : '';
}
function renderArticles() {
  document.getElementById('articles-container').innerHTML = posts.filter(p=>p.type==='article').map(createCard).join('');
}
function renderPhotos() {
  document.getElementById('photos-container').innerHTML = posts.filter(p=>p.type==='astrophoto').map(createCard).join('');
}

// RENDERING COMPONENTS
window.createCard = function(post) {
  const isPhoto = post.type === 'astrophoto';
  let imgHtml = '';
  if (post.imageUrl) {
     imgHtml = `<div class="card-image-wrap"><img src="${post.imageUrl}" alt="${post.title}"></div>`;
  }
  
  let contentHtml = '';
  if (isPhoto) {
    contentHtml = `<div class="tech-details"><h4 style="color:var(--accent-purple); margin-bottom:0.5rem;">Acquisition Details</h4><p>${post.description || 'No processing details provided.'}</p></div>`;
  } else {
    contentHtml = `<div style="white-space:pre-wrap; font-size:1.1rem; opacity:0.9;">`;
    if (post.content) {
       contentHtml += post.content;
       if (post.inlineImage) {
           contentHtml += `<div class="inline-img-wrap"><img src="${post.inlineImage}" style="width:100%; height:auto; display:block;" alt="Inline illustration"></div>`;
       }
    } else {
       contentHtml += `<p>${post.excerpt}</p>`;
    }
    contentHtml += `</div>`;
  }
  
  const boxId = `reaction-${post._id}`;
  setTimeout(() => updateReactionUI(post._id, boxId), 0);
  
  return `
    <article class="card glass-panel">
      <header>
        <h2>${post.title}</h2>
        <div class="meta">
          <span>By <span style="color:var(--accent-blue)">${post.author}</span></span> • <span>${post.date}</span>
        </div>
      </header>
      ${imgHtml}
      <div class="content">${contentHtml}</div>
      <div class="reaction-box" id="${boxId}"></div>
    </article>
  `;
}

// REACTIONS OVER THE NETWORK
async function updateServerPost(post) {
    const payload = {...post};
    delete payload._id;
    await fetch(`${API_BASE}/posts/${post._id}`, {
        method: 'PUT',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(payload)
    });
}

window.updateReactionUI = function(postId, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const post = posts.find(p => p._id === postId);
  if (!post) return;
  
  // Track local user reactions
  if(!post.userReactions) post.userReactions = {};
  const myReact = currentUser ? post.userReactions[currentUser] : null;
  
  const likeBg = myReact === 'like' ? 'rgba(58, 134, 255, 0.2)' : 'var(--glass-bg)';
  const likeColor = myReact === 'like' ? 'var(--accent-blue)' : 'var(--text-main)';
  const dislikeBg = myReact === 'dislike' ? 'rgba(255, 58, 58, 0.2)' : 'var(--glass-bg)';
  const dislikeColor = myReact === 'dislike' ? '#ff3a3a' : 'var(--text-main)';

  container.innerHTML = `
    <div class="reaction-buttons">
      <button class="glass-panel reaction-btn" style="background: ${likeBg}; color: ${likeColor};" onclick="handleLike('${postId}')">
        👍 <span>${post.likes || 0}</span>
      </button>
      <button class="glass-panel reaction-btn" style="background: ${dislikeBg}; color: ${dislikeColor};" onclick="handleDislike('${postId}')">
        👎 <span>${post.dislikes || 0}</span>
      </button>
    </div>
    <div class="comments">
      <h4>Comments (${post.comments.length})</h4>
      <div class="comment-list">
        ${post.comments.map(c => `
          <div class="comment glass-panel">
            <div class="comment-meta">
              <span style="font-weight: 600; color: var(--accent-purple);">${c.user}</span>
              <span style="color: var(--text-muted);">${c.date}</span>
            </div>
            <p>${c.text}</p>
          </div>
        `).join('')}
        ${post.comments.length===0 ? '<p style="color:var(--text-muted); font-style:italic;">No comments yet.</p>' : ''}
      </div>
      <form class="comment-form" onsubmit="addComment(event, '${postId}')">
        <input type="text" id="comment-input-${postId}" class="comment-input" placeholder="Add a comment...">
        <button type="submit" class="btn">Post</button>
      </form>
    </div>
  `;
}

window.handleLike = async function(postId) {
  if(!currentUser) return alert("Please login to react.");
  const post = posts.find(p => p._id === postId);
  if(!post.userReactions) post.userReactions = {};
  const myReact = post.userReactions[currentUser];
  
  if (myReact === 'like') { post.likes--; post.userReactions[currentUser] = null; }
  else {
    post.likes++;
    if (myReact === 'dislike') post.dislikes--;
    post.userReactions[currentUser] = 'like';
  }
  updateReactionUI(postId, `reaction-${postId}`);
  await updateServerPost(post);
}

window.handleDislike = async function(postId) {
  if(!currentUser) return alert("Please login to react.");
  const post = posts.find(p => p._id === postId);
  if(!post.userReactions) post.userReactions = {};
  const myReact = post.userReactions[currentUser];
  
  if (myReact === 'dislike') { post.dislikes--; post.userReactions[currentUser] = null; }
  else {
    post.dislikes++;
    if (myReact === 'like') post.likes--;
    post.userReactions[currentUser] = 'dislike';
  }
  updateReactionUI(postId, `reaction-${postId}`);
  await updateServerPost(post);
}

window.addComment = async function(event, postId) {
  event.preventDefault();
  const input = document.getElementById(`comment-input-${postId}`);
  const text = input.value.trim();
  if (!text) return;
  const post = posts.find(p => p._id === postId);
  
  post.comments.push({
    user: currentUser || "GuestUser",
    text: text,
    date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
  });
  input.value = "";
  
  updateReactionUI(postId, `reaction-${postId}`);
  await updateServerPost(post);
}
