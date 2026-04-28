import { AppDataSource } from "@shared/typeorm/data-source";
import { Repository } from "typeorm";
import Student from "@modules/students/typeorm/entities/Students";

export default class StudentsRepository {
  private ormRepository: Repository<Student>;

  constructor() {
    this.ormRepository = AppDataSource.getRepository(Student);
  }

  public async findByName(name: string): Promise<Student | null> {
    const student = await this.ormRepository.findOne({
      where: { name },
    });

    return student;
  }
}