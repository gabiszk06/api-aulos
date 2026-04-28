import AppError from "@shared/errors/AppError";
import { AppDataSource } from "@shared/typeorm/data-source";
import Student from "@modules/students/typeorm/entities/Students";

interface IRequest {
  id: string;
}

export default class ShowStudentService {
  public async execute({ id }: IRequest): Promise<Student> {
    const studentsRepository = AppDataSource.getRepository(Student);

    const student = await studentsRepository.findOneBy({ id });

    if (!student) {
      throw new AppError("Student not found.");
    }

    return student;
  }
}