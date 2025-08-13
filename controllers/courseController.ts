import { Request, Response } from 'express';
import { CourseModel } from '../models/courseModel';
import { StudentModel } from '../models/studentModel';

export const CourseController = {
  async index(req: Request, res: Response) {
    try {
      const courses = await CourseModel.findAll();
      const results = await Promise.all(courses.map(async c => {
        const students = await StudentModel.findByCourseId(Number(c.id));
        return { ...c, students };
      }));
      return res.json(results);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ message: 'Internal server error' });
    }
  },

  async show(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);
      const course = await CourseModel.findById(id);
      if (!course) return res.status(404).json({ message: 'Course not found' });
      const students = await StudentModel.findByCourseId(id);
      return res.json({ ...course, students });
    } catch (err) {
      console.error(err);
      return res.status(500).json({ message: 'Internal server error' });
    }
  },

  async store(req: Request, res: Response) {
    try {
      const { name, description } = req.body;
      if (!name) return res.status(400).json({ message: 'name is required' });
      const id = await CourseModel.create({ name, description });
      const created = await CourseModel.findById(id);
      return res.status(201).json(created);
    } catch (err: any) {
      console.error(err);
      return res.status(500).json({ message: 'Internal server error' });
    }
  },

  async update(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);
      const { name, description } = req.body;
      const ok = await CourseModel.update(id, { name, description });
      if (!ok) return res.status(404).json({ message: 'Course not found' });
      const updated = await CourseModel.findById(id);
      return res.json(updated);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ message: 'Internal server error' });
    }
  },

  async destroy(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);
      const ok = await CourseModel.delete(id);
      if (!ok) return res.status(404).json({ message: 'Course not found' });
      return res.status(204).send();
    } catch (err) {
      console.error(err);
      return res.status(500).json({ message: 'Internal server error' });
    }
  }
};