import { AppDataSource } from "@shared/typeorm/data-source";
import Student from "@modules/students/typeorm/entities/Students";

export default class ListStudentService {
  public async execute(): Promise<Student[]> {
    const studentsRepository = AppDataSource.getRepository(Student);

    return studentsRepository.find();
  }
}