const bcrypt = require('bcryptjs');

// ฐานข้อมูลจำลอง (In-Memory)
let users = [];

class User {
  // ฟังก์ชันสร้างผู้ใช้ใหม่พร้อมเข้ารหัสรหัสผ่าน
  static async create(username, password, role = 'user') {
    const salt = await bcrypt.genSalt(10); // สร้างตัวกวนรหัส (Salt)
    const hashedPassword = await bcrypt.hash(password, salt); // เข้ารหัสรหัสผ่าน

    const newUser = {
      id: users.length + 1,
      username,
      password: hashedPassword,
      role
    };
    users.push(newUser);
    return newUser;
  }

  // ฟังก์ชันค้นหาผู้ใช้
  static findOne(username) {
    return users.find(u => u.username === username);
  }
}

// สร้างบัญชี Admin เริ่มต้นให้โดยอัตโนมัติเมื่อระบบรัน
(async () => {
  await User.create('admin', 'password123', 'admin');
  console.log('🛡️ ระบบสร้างบัญชี Admin เริ่มต้นเรียบร้อยแล้ว');
})();

module.exports = User;