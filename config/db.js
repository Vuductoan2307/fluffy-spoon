const mysql = require('mysql2');
require('dotenv').config();

// Tạo kết nối (Pool để tối ưu hiệu năng)
const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',      // Hoặc URL Cloud nếu dùng Cloud DB
    user: process.env.DB_USER || 'root',           // Username của bạn
    password: process.env.DB_PASSWORD || '1234',   // Password của bạn (đã sửa thành 1234)
    database: process.env.DB_NAME || 'STUDENTSREG', // Tên database trong file SQL (đã sửa thành STUDENTSREG)
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Chuyển đổi sang dạng Promise để dùng async/await cho mượt
const db = pool.promise();

module.exports = db;
