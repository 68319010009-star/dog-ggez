function dogSVG(color){
  return `<svg viewBox="0 0 100 100" fill="none"><path d="M30 62c0-16 9-28 20-28s20 12 20 28" stroke="${color}" stroke-width="2.4" stroke-linecap="round"/><path d="M34 38c-4-8-2-16 3-18 3 6 2 12-1 17" stroke="${color}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M66 38c4-8 2-16-3-18-3 6-2 12 1 17" stroke="${color}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="43" cy="42" r="3" fill="${color}"/><circle cx="57" cy="42" r="3" fill="${color}"/><ellipse cx="50" cy="52" rx="3.4" ry="2.6" fill="${color}"/><path d="M45 57c1.5 2 8 2 10 0" stroke="${color}" stroke-width="2" stroke-linecap="round"/></svg>`;
}

const DOGS = [
  {id:"DGZ-014", name:"มะม่วง", breed:"Golden Retriever", breedTh:"โกลเด้น รีทรีฟเวอร์", sex:"เมีย", age:9, price:18900, badge:"ยอดนิยม"},
  {id:"DGZ-002", name:"ถั่วดำ", breed:"Poodle", breedTh:"พุดเดิ้ล ทอย", sex:"ผู้", age:8, price:22500, badge:"เหลือ 1 ตัว"},
  {id:"DGZ-005", name:"บัวลอย", breed:"Shih Tzu", breedTh:"ชิสุ", sex:"เมีย", age:10, price:15900, badge:null},
  {id:"DGZ-007", name:"ข้าวเหนียว", breed:"Corgi", breedTh:"คอร์กี้", sex:"ผู้", age:11, price:26900, badge:"พ่อพันธุ์แชมป์"},
  {id:"DGZ-009", name:"ส้มโอ", breed:"Pomeranian", breedTh:"ปอมเมอเรเนียน", sex:"เมีย", age:9, price:17500, badge:null},
  {id:"DGZ-011", name:"หิมะ", breed:"Husky", breedTh:"ไซบีเรียน ฮัสกี้", sex:"ผู้", age:12, price:24900, badge:null},
  {id:"DGZ-013", name:"น้ำตาล", breed:"Labrador", breedTh:"ลาบราดอร์", sex:"เมีย", age:10, price:19500, badge:null},
  {id:"DGZ-016", name:"ต้นหอม", breed:"Bangkaew", breedTh:"ไทยบางแก้ว", sex:"ผู้", age:8, price:12900, badge:"สายพันธุ์ไทย"},
];

const BREEDS = ["ทั้งหมด", ...new Set(DOGS.map(d=>d.breedTh))];
let activeBreed = "ทั้งหมด";
let cart = {};

function renderChips(){
  document.getElementById('chipGroup').innerHTML = BREEDS.map(b =>
    `<button class="chip ${b===activeBreed?'active':''}" onclick="setBreed('${b}')">${b}</button>`
  ).join('');
}
function setBreed(b){ activeBreed = b; renderChips(); render(); }

function getFiltered(){
  let list = activeBreed==="ทั้งหมด" ? [...DOGS] : DOGS.filter(d=>d.breedTh===activeBreed);
  const sort = document.getElementById('sortSelect').value;
  if(sort==="price-asc") list.sort((a,b)=>a.price-b.price);
  if(sort==="price-desc") list.sort((a,b)=>b.price-a.price);
  if(sort==="age-asc") list.sort((a,b)=>a.age-b.age);
  return list;
}

function render(){
  const grid = document.getElementById('grid');
  grid.innerHTML = getFiltered().map(d => `
    <div class="card">
      <div class="card-top">
        ${d.badge ? `<div class="badge">${d.badge}</div>` : ''}
        <div class="card-id mono">${d.id}</div>
        ${dogSVG('#F1E9D8')}
      </div>
      <div class="card-body">
        <div class="breed">${d.breedTh}</div>
        <h3>${d.name}</h3>
        <div class="card-meta"><span>${d.sex}</span>·<span>${d.age} สัปดาห์</span></div>
        <div class="card-foot">
          <div class="price">${d.price.toLocaleString()}<span>บาท พร้อมใบเพ็ดดีกรี</span></div>
          <button class="add-btn" onclick="addToCart('${d.id}')">+ ตะกร้า</button>
        </div>
      </div>
    </div>
  `).join('') || `<p style="padding:40px;color:#8a8371;">ยังไม่มีสุนัขในหมวดนี้ตอนนี้</p>`;
}

function addToCart(id){ cart[id] = (cart[id]||0) + 1; updateCart(); toggleDrawer(true); }
function changeQty(id, delta){ cart[id] = (cart[id]||0) + delta; if(cart[id]<=0) delete cart[id]; updateCart(); }
function removeItem(id){ delete cart[id]; updateCart(); }

function updateCart(){
  const count = Object.values(cart).reduce((a,b)=>a+b,0);
  document.getElementById('cartCount').textContent = count;
  const itemsEl = document.getElementById('drawerItems');
  const ids = Object.keys(cart);
  if(ids.length===0){
    itemsEl.innerHTML = `<p class="drawer-empty">ยังไม่มีสุนัขในตะกร้า</p>`;
  } else {
    itemsEl.innerHTML = ids.map(id=>{
      const d = DOGS.find(x=>x.id===id);
      return `
      <div class="drawer-item">
        ${dogSVG('#C9A227')}
        <div class="drawer-item-info">
          <b>${d.name} · ${d.breedTh}</b>
          <span>${d.price.toLocaleString()} บาท</span>
          <div class="qty-ctrl">
            <button onclick="changeQty('${id}',-1)">−</button>
            <span>${cart[id]}</span>
            <button onclick="changeQty('${id}',1)">+</button>
          </div>
          <button class="remove-btn" onclick="removeItem('${id}')">นำออก</button>
        </div>
      </div>`;
    }).join('');
  }
  document.getElementById('drawerTotal').textContent = ids.reduce((sum,id)=> sum + DOGS.find(x=>x.id===id).price * cart[id], 0).toLocaleString() + ' บาท';
}

function toggleDrawer(open){
  document.getElementById('drawer').classList.toggle('open', open);
  document.getElementById('overlay').classList.toggle('open', open);
}

// --- เปิด/ปิด หน้าต่างล็อกอิน ---
function toggleLoginModal(show) {
  document.getElementById('loginModal').classList.toggle('open', show);
}
function closeLoginModal(e) {
  if(e.target.id === 'loginModal') toggleLoginModal(false);
}

// --- จัดการฟอร์มเมื่อกดปุ่มล็อกอิน ---
async function handleLogin(e) {
  e.preventDefault(); // ป้องกันหน้าเว็บรีเฟรช
  const user = document.getElementById('usernameInput').value;
  const pass = document.getElementById('passwordInput').value;
  
  await loginUser(user, pass);
}

// --- ระบบ Auth (Login / Register) ---
let isLoginMode = true;

function toggleLoginModal(show) {
  document.getElementById('loginModal').classList.toggle('open', show);
  if (show) {
    isLoginMode = true;
    updateModalUI();
  }
}

function closeLoginModal(e) {
  if (e.target.id === 'loginModal') toggleLoginModal(false);
}

function toggleMode(e) {
  e.preventDefault();
  isLoginMode = !isLoginMode;
  updateModalUI();
}

function updateModalUI() {
  document.getElementById('modalTitle').innerText = isLoginMode ? 'เข้าสู่ระบบ' : 'สมัครสมาชิก';
  document.getElementById('submitBtn').innerText = isLoginMode ? 'ล็อกอิน' : 'สมัครสมาชิก';
  document.getElementById('toggleAuthMode').innerText = isLoginMode ? 'ยังไม่มีบัญชี? สมัครสมาชิก' : 'มีบัญชีแล้ว? เข้าสู่ระบบ';
  document.getElementById('loginForm').reset();
}

async function handleAuth(e) {
  e.preventDefault();
  const username = document.getElementById('usernameInput').value;
  const password = document.getElementById('passwordInput').value;
  
  const endpoint = isLoginMode ? 'login' : 'register';
  
  try {
    const response = await fetch(`http://localhost:5000/api/${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    const data = await response.json();
    
    if (response.ok) {
      if (isLoginMode) {
        localStorage.setItem('token', data.token);
        alert('เข้าสู่ระบบสำเร็จ!');
        toggleLoginModal(false);
      } else {
        alert('สมัครสมาชิกสำเร็จ! กรุณาเข้าสู่ระบบ');
        isLoginMode = true; // สลับกลับไปหน้าล็อกอิน
        updateModalUI();
      }
    } else {
      alert(data.message); // แจ้งเตือนเช่น รหัสผิด หรือ ชื่อซ้ำ
    }
  } catch (error) {
    alert('ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ Backend ได้');
  }
}