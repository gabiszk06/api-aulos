import studentsRouter from "@modules/students/routes/students.routes";
import {Router} from "express";

const routes = Router();
routes.use('/students', studentsRouter);

routes.get('/', (request, response)=>{
    response.json({message: 'Hello Dev!'});
    return;
})

export default routes;