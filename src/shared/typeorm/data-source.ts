import "reflect-metadata";
import { DataSource } from "typeorm";
import path from "path";
import Students from "@modules/students/typeorm/entities/Students";
export const AppDataSource = new DataSource({
    type: "postgres",
    host: "localhost",
    port: 5433,
    username: "postgres",
    password: "docker",
    database: "apialunos",
    synchronize: true, // ⚠ apenas em desenvolvimento
    logging: false,
    entities: [Students],
    migrations: [path.join("src", "shared", "typeorm", "migrations", "*.ts")],
    subscribers: [],
});