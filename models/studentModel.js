const db = require('../config/db');

// Nếu biến môi trường USE_MOCK=true thì sử dụng mock in-memory để test API offline
if (process.env.USE_MOCK === 'true') {
  let students = [
    { SID: '1001', SNAME: 'Nguyen Van A', EMAIL: 'a@example.com', Tutor_Id: null },
    { SID: '1002', SNAME: 'Tran Thi B', EMAIL: 'b@example.com', Tutor_Id: null }
  ];

  const studentModel = {
    getAllStudents: async () => {
      return students;
    },
    addStudent: async (name, age, email) => {
      const lastSid = students.length > 0 ? parseInt(students[students.length - 1].SID) : 1000;
      const newSid = String(lastSid + 1);
      const newStudent = { SID: newSid, SNAME: name, EMAIL: email, Tutor_Id: null };
      students.push(newStudent);
      return newSid;
    },
    updateStudent: async (id, name, email) => {
      const idx = students.findIndex(s => s.SID === String(id));
      if (idx === -1) throw new Error('Student not found');
      students[idx].SNAME = name ?? students[idx].SNAME;
      students[idx].EMAIL = email ?? students[idx].EMAIL;
    },
    deleteStudent: async (id) => {
      students = students.filter(s => s.SID !== String(id));
    }
  };

  module.exports = studentModel;
} else {
  const studentModel = {
    getAllStudents: async () => {
      const [rows] = await db.query('SELECT * FROM STUDENT');
      return rows;
    },
    addStudent: async (name, age, email) => {
      const [rows] = await db.query('SELECT SID FROM STUDENT ORDER BY CAST(SID AS UNSIGNED) DESC LIMIT 1');
      const lastSid = rows.length > 0 ? parseInt(rows[0].SID) : 1000;
      const newSid = String(lastSid + 1);
      await db.query(
        'INSERT INTO STUDENT (SID, SNAME, EMAIL, Tutor_Id) VALUES (?, ?, ?, NULL)',
        [newSid, name, email]
      );
      return newSid;
    },
    updateStudent: async (id, name, email) => {
      await db.query(
        'UPDATE STUDENT SET SNAME = ?, EMAIL = ? WHERE SID = ?',
        [name, email, id]
      );
    },
    deleteStudent: async (id) => {
      await db.query(
        'DELETE FROM STUDENT WHERE SID = ?',
        [id]
      );
    },
  };

  module.exports = studentModel;
}
