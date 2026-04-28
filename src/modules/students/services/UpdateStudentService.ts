import AppError from "@shared/errors/AppError";
import { AppDataSource } from "@shared/typeorm/data-source";
import Student from "@modules/students/typeorm/entities/Students";

interface IRequest {
  id: string;
  name: string;
  age: number;
  course: string;
  final_grade: number;
  subject: string;
}

export default class UpdateStudentService {
  public async execute({
    id,
    name,
    age,
    course,
    final_grade,
    subject,
  }: IRequest): Promise<Student> {

    const studentsRepository = AppDataSource.getRepository(Student);

    const student = await studentsRepository.findOneBy({ id });

    if (!student) {
      throw new AppError("Student not found.");
    }

    const studentExists = await studentsRepository.findOneBy({ name });

    if (studentExists && studentExists.id !== student.id) {
      throw new AppError("There is already a student with this name.");
    }

    student.name = name;
    student.age = age;
    student.course = course;
    student.final_grade = final_grade;
    student.subject = subject;

    await studentsRepository.save(student);

    return student;
  }
}