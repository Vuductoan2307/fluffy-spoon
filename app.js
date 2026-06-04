// Đưa dòng này lên đầu tiên để load các biến từ file .env
require('dotenv').config(); 

const express = require('express');
const studentRoutes = require('./routes/studentRoutes');
const db = require('./config/db');

const app = express();
app.use(express.json()); // Để đọc được dữ liệu JSON gửi lên từ body

// Kiểm tra kết nối CSDL khi khởi động app
if (process.env.USE_MOCK !== 'true') {
    db.getConnection()
        .then(connection => {
            console.log('👉 Kết nối Cơ sở dữ liệu thành công!');
            connection.release();
        })
        .catch(err => {
            console.error('❌ Lỗi kết nối CSDL:', err.message);
        });
} else {
    console.log('ℹ️ Chế độ mock: bỏ qua kiểm tra kết nối CSDL');
}

// Sử dụng các tuyến đường (Routes) đã định nghĩa
app.use('/api', studentRoutes);

// Lấy PORT từ file .env (nếu không tìm thấy sẽ mặc định là 3000)
const PORT = process.env.PORT || 3000; 

app.listen(PORT, () => {
    console.log(`🚀 Server đang chạy tại http://localhost:${PORT}`);
});