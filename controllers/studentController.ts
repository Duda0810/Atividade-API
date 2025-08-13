import { Request, Response } from 'express';
import { StudentModel } from '../models/studentModel';
import { CourseModel } from '../models/courseModel';

export const StudentController = {
  async index(req: Request, res: Response) {
    try {
      const students = await StudentModel.findAll();
      return res.json(students);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ message: 'Internal server error' });
    }
  },

  async show(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);
      const student = await StudentModel.findById(id);
      if (!student) return res.status(404).json({ message: 'Student not found' });
      return res.json(student);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ message: 'Internal server error' });
    }
  },

  async store(req: Request, res: Response) {
    try {
      const { name, email, course_id, enrolled_at } = req.body;
      if (!name || !email) return res.status(400).json({ message: 'name and email are required' });

      if (course_id) {
        const course = await CourseModel.findById(Number(course_id));
        if (!course) return res.status(400).json({ message: 'course_id invalid' });
      }

      const id = await StudentModel.create({ name, email, course_id, enrolled_at });
      const created = await StudentModel.findById(id);
      return res.status(201).json(created);
    } catch (err: any) {
      console.error(err);
      if (err?.code === 'ER_DUP_ENTRY') {
        return res.status(400).json({ message: 'email already exists' });
      }
      return res.status(500).json({ message: 'Internal server error' });
    }
  },

  async update(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);
      const { name, email, course_id, enrolled_at } = req.body;

      if (course_id) {
        const course = await CourseModel.findById(Number(course_id));
        if (!course) return res.status(400).json({ message: 'course_id invalid' });
      }

      const ok = await StudentModel.update(id, { name, email, course_id, enrolled_at });
      if (!ok) return res.status(404).json({ message: 'Student not found' });
      const updated = await StudentModel.findById(id);
      return res.json(updated);
    } catch (err: any) {
      console.error(err);
      if (err?.code === 'ER_DUP_ENTRY') {
        return res.status(400).json({ message: 'email already exists' });
      }
      return res.status(500).json({ message: 'Internal server error' });
    }
  },

  async destroy(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);
      const ok = await StudentModel.delete(id);
      if (!ok) return res.status(404).json({ message: 'Student not found' });
      return res.status(204).send();
    } catch (err) {
      console.error(err);
      return res.status(500).json({ message: 'Internal server error' });
    }
  }
};