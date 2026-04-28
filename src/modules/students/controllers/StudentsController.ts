import { Request, Response, NextFunction } from 'express';

import CreateStudentService from '../services/CreateStudentService';
import DeleteStudentService from '../services/DeleteStudentService';
import ListStudentService from '../services/ListStudentService';
import ShowStudentService from '../services/ShowStudentService';
import UpdateStudentService from '../services/UpdateStudentService';

export default class StudentsController {
  public async index(
    request: Request,
    response: Response,
    next: NextFunction,
  ): Promise<Response | void> {
    try {
      const listStudents = new ListStudentService();
      const students = await listStudents.execute();

      return response.json(students);
    } catch (err) {
      next(err);
    }
  }

  public async show(
    request: Request,
    response: Response,
    next: NextFunction,
  ): Promise<Response | void> {
    try {
      const id = request.params.id as string;

      const showStudent = new ShowStudentService();
      const student = await showStudent.execute({ id });

      return response.json(student);
    } catch (err) {
      next(err);
    }
  }

  public async create(
    request: Request,
    response: Response,
    next: NextFunction,
  ): Promise<Response | void> {
    try {
      const { name, age, course, final_grade, subject } = request.body;

      const createStudent = new CreateStudentService();
      const student = await createStudent.execute({
        name,
        age,
        course,
        final_grade,
        subject,
      });

      return response.status(201).json(student);
    } catch (err) {
      next(err);
    }
  }

  public async update(
    request: Request,
    response: Response,
    next: NextFunction,
  ): Promise<Response | void> {
    try {
      const id = request.params.id as string;
      const { name, age, course, final_grade, subject } = request.body;

      const updateStudent = new UpdateStudentService();
      const student = await updateStudent.execute({
        id,
        name,
        age,
        course,
        final_grade,
        subject,
      });

      return response.json(student);
    } catch (err) {
      next(err);
    }
  }

  public async delete(
    request: Request,
    response: Response,
    next: NextFunction,
  ): Promise<Response | void> {
    try {
      const id = request.params.id as string;

      const deleteStudent = new DeleteStudentService();
      await deleteStudent.execute({ id });

      return response.status(204).send();
    } catch (err) {
      next(err);
    }
  }
}