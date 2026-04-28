import AppError from "@shared/errors/AppError";
import { AppDataSource } from "@shared/typeorm/data-source";
import Student from "@modules/students/typeorm/entities/Students";

interface IRequest {
  name: string;
  age: number;
  course: string;
  final_grade: number;
  subject: string;
}

export default class CreateStudentService {
  public async execute({
    name,
    age,
    course,
    final_grade,
    subject,
  }: IRequest): Promise<Student> {

    const studentsRepository = AppDataSource.getRepository(Student);

    const studentExists = await studentsRepository.findOne({
      where: { name },
    });

    if (studentExists) {
      throw new AppError("There is already a student with this name.");
    }

    const student = studentsRepository.create({
      name,
      age,
      course,
      final_grade,
      subject,
    });

    await studentsRepository.save(student);

    return student;
  }
}