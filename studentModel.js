const db = require('./config/db');

const studentModel = {
  getAllStudents: async () => {
    const [rows] = await db.query('SELECT * FROM STUDENT');
    return rows;
  },

  addStudent: async (name, age, email) => {
    // Retrieve the maximum SID to determine the next one
    const [rows] = await db.query('SELECT SID FROM STUDENT ORDER BY CAST(SID AS UNSIGNED) DESC LIMIT 1');
    const lastSid = rows.length > 0 ? parseInt(rows[0].SID) : 1000;
    const newSid = String(lastSid + 1);
    // Insert the student into the database. Age is ignored since the STUDENT table has no age column.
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
