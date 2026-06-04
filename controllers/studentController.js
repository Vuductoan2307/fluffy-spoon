// controllers/studentController.js
const studentModel = require('../models/studentModel');

// [READ] - Lấy danh sách toàn bộ sinh viên (sử dụng model)
exports.getAllStudents = async (req, res) => {
    try {
        const rows = await studentModel.getAllStudents();
        const result = rows.map(r => ({ id: r.SID, name: r.SNAME, email: r.EMAIL, tutor_id: r.Tutor_Id }));
        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// [CREATE] - Thêm sinh viên mới (model trả về SID mới)
exports.createStudent = async (req, res) => {
    const { name, email } = req.body;
    try {
        const newId = await studentModel.addStudent(name, null, email);
        res.status(201).json({ message: 'Thêm sinh viên thành công!', id: newId });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// [UPDATE] - Cập nhật thông tin sinh viên
exports.updateStudent = async (req, res) => {
    const { id } = req.params;
    const { name, email } = req.body;
    try {
        await studentModel.updateStudent(id, name, email);
        res.status(200).json({ message: 'Cập nhật thành công!' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// [DELETE] - Xóa sinh viên
exports.deleteStudent = async (req, res) => {
    const { id } = req.params;
    try {
        await studentModel.deleteStudent(id);
        res.status(200).json({ message: 'Xóa sinh viên thành công!' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};