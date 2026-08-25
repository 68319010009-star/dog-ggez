const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

// --- ฟังก์ชันสมัครสมาชิก (Register) ---
const register = async (req, res) => {
  const { username, password } = req.body;

  try {
    // เช็คว่ามีผู้ใช้นี้ซ้ำหรือไม่
    const existingUser = User.findOne(username);
    if (existingUser) {
      return res.status(400).json({ message: 'ชื่อผู้ใช้งานนี้มีคนใช้แล้ว กรุณาใช้ชื่ออื่น' });
    }

    // สร้างผู้ใช้ใหม่
    await User.create(username, password);
    res.status(201).json({ message: 'สมัครสมาชิกสำเร็จ! กรุณาเข้าสู่ระบบ' });
  } catch (error) {
    res.status(500).json({ message: 'เกิดข้อผิดพลาด', error: error.message });
  }
};

// --- ฟังก์ชันเข้าสู่ระบบ (Login) ---
const login = async (req, res) => {
  const { username, password } = req.body;

  try {
    const user = User.findOne(username);
    if (!user) {
      return res.status(401).json({ message: 'ไม่พบชื่อผู้ใช้งานนี้' });
    }

    // ตรวจสอบรหัสผ่านที่กรอกมา กับรหัสที่เข้ารหัสไว้
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'รหัสผ่านไม่ถูกต้อง' });
    }

    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    res.json({ token, message: 'เข้าสู่ระบบสำเร็จ' });
  } catch (error) {
    res.status(500).json({ message: 'เกิดข้อผิดพลาด', error: error.message });
  }
};

module.exports = { login, register };