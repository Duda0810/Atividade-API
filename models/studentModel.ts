import pool from '../database/connection';
import type { Course } from './courseModel';
import { RowDataPacket, ResultSetHeader } from 'mysql2';

export type Student = {
  id?: number;
  name: string;
  email: string;
  course_id?: number | null;
  enrolled_at?: string;
  created_at?: string;
  course?: Course | null;
};

export const StudentModel = {
  async findAll(): Promise<Student[]> {
    const [rows] = await pool.query<RowDataPacket[]>(`
      SELECT s.*, c.id as c_id, c.name as c_name, c.description as c_description
      FROM students s
      LEFT JOIN courses c ON s.course_id = c.id
      ORDER BY s.id
    `);

    return rows.map(r => ({
      id: r.id,
      name: r.name,
      email: r.email,
      course_id: r.course_id,
      enrolled_at: r.enrolled_at,
      created_at: r.created_at,
      course: r.c_id ? { id: r.c_id, name: r.c_name, description: r.c_description } : null
    }));
  },

  async findById(id: number): Promise<Student | null> {
    const [rows] = await pool.query<RowDataPacket[]>(`
      SELECT s.*, c.id as c_id, c.name as c_name, c.description as c_description
      FROM students s
      LEFT JOIN courses c ON s.course_id = c.id
      WHERE s.id = ?
    `, [id]);

    if (!rows.length) return null;
    const r = rows[0];
    return {
      id: r.id,
      name: r.name,
      email: r.email,
      course_id: r.course_id,
      enrolled_at: r.enrolled_at,
      created_at: r.created_at,
      course: r.c_id ? { id: r.c_id, name: r.c_name, description: r.c_description } : null
    };
  },

  async create(student: Student): Promise<number> {
    const [result] = await pool.query<ResultSetHeader>(
      'INSERT INTO students (name, email, course_id, enrolled_at) VALUES (?, ?, ?, ?)',
      [student.name, student.email, student.course_id ?? null, student.enrolled_at ?? null]
    );
    return result.insertId;
  },

  async update(id: number, student: Partial<Student>): Promise<boolean> {
    const [result] = await pool.query<ResultSetHeader>(`
      UPDATE students SET
        name = IFNULL(?, name),
        email = IFNULL(?, email),
        course_id = ?,
        enrolled_at = IFNULL(?, enrolled_at)
      WHERE id = ?
    `, [student.name ?? null, student.email ?? null, student.course_id ?? null, student.enrolled_at ?? null, id]);

    return result.affectedRows > 0;
  },

  async delete(id: number): Promise<boolean> {
    const [result] = await pool.query<ResultSetHeader>(
      'DELETE FROM students WHERE id = ?',
      [id]
    );
    return result.affectedRows > 0;
  },

  async findByCourseId(courseId: number): Promise<Student[]> {
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM students WHERE course_id = ? ORDER BY id',
      [courseId]
    );
    return rows as Student[];
  }
};
