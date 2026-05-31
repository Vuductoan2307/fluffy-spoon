// controllers/studentController.js
const db = require('../config/db');

// [READ] - Lấy danh sách toàn bộ sinh viên
exports.getAllStudents = async (req, res) => {
    try {
        const [rows] = await db.query("SELECT SID as id, SNAME as name, EMAIL as email, Tutor_Id as tutor_id FROM STUDENT");
        res.status(200).json(rows);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// [CREATE] - Thêm sinh viên mới
exports.createStudent = async (req, res) => {
    const { id, name, email } = req.body; // Các trường tùy thuộc vào file .sql của bạn
    try {
        await db.query("INSERT INTO STUDENT (SID, SNAME, EMAIL) VALUES (?, ?, ?)", [id, name, email]);
        res.status(201).json({ message: "Thêm sinh viên thành công!" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// [UPDATE] - Cập nhật thông tin sinh viên
exports.updateStudent = async (req, res) => {
    const { id } = req.params;
    const { name, email } = req.body;
    try {
        await db.query("UPDATE STUDENT SET SNAME = ?, EMAIL = ? WHERE SID = ?", [name, email, id]);
        res.status(200).json({ message: "Cập nhật thành công!" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// [DELETE] - Xóa sinh viên
exports.deleteStudent = async (req, res) => {
    const { id } = req.params;
    try {
        await db.query("DELETE FROM STUDENT WHERE SID = ?", [id]);
        res.status(200).json({ message: "Xóa sinh viên thành công!" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};