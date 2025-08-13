import pool from '../database/connection';

export type Course = {
  id?: number;
  name: string;
  description?: string | null;
  created_at?: string;
};

export const CourseModel = {
  async findAll(): Promise<Course[]> {
    const [rows] = await pool.query('SELECT * FROM courses ORDER BY id');
    return rows as Course[];
  },

  async findById(id: number): Promise<Course | null> {
    const [rows] = await pool.query('SELECT * FROM courses WHERE id = ?', [id]);
    const arr = rows as Course[];
    return arr.length ? arr[0] : null;
  },

  async create(course: Course): Promise<number> {
    const [result] = await pool.query('INSERT INTO courses (name, description) VALUES (?, ?)', [course.name, course.description]);
    // @ts-ignore
    return (result as any).insertId;
  },

  async update(id: number, course: Partial<Course>): Promise<boolean> {
    const [result] = await pool.query('UPDATE courses SET name = IFNULL(?, name), description = IFNULL(?, description) WHERE id = ?', [course.name ?? null, course.description ?? null, id]);
    // @ts-ignore
    return (result as any).affectedRows > 0;
  },

  async delete(id: number): Promise<boolean> {
    const [result] = await pool.query('DELETE FROM courses WHERE id = ?', [id]);
    // @ts-ignore
    return (result as any).affectedRows > 0;
  }
};