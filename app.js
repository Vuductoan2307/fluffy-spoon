// app.js
const express = require('express');
const studentRoutes = require('./routes/studentRoutes');
const db = require('./config/db');

const app = express();
app.use(express.json()); // Để đọc được dữ liệu JSON gửi lên từ body

// Kiểm tra kết nối CSDL khi khởi động app
db.getConnection()
    .then(connection => {
        console.log('👉 Kết nối Cơ sở dữ liệu thành công!');
        connection.release();
    })
    .catch(err => {
        console.error('❌ Lỗi kết nối CSDL:', err.message);
    });

// Sử dụng các tuyến đường (Routes) đã định nghĩa
app.use('/api', studentRoutes);

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`🚀 Server đang chạy tại http://localhost:${PORT}`);
});