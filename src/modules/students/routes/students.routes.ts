import { Router } from 'express';
import StudentsController from '../controllers/StudentsController';
import { celebrate, Joi, Segments } from 'celebrate';

const studentsRouter = Router();
const studentsController = new StudentsController();

studentsRouter.get('/', async (req, res, next) => {
  try {
    await studentsController.index(req, res, next);
  } catch (err) {
    next(err);
  }
});


studentsRouter.get('/:id',
  celebrate({
    [Segments.PARAMS]: {
      id: Joi.string().uuid().required(),
    },
  }),
  async (req, res, next) => {
    try {
      await studentsController.show(req, res, next);
    } catch (err) {
      next(err);
    }
  }
);

studentsRouter.post('/',
  celebrate({
    [Segments.BODY]: {
      name: Joi.string().required(),
      age: Joi.number().min(0).required(),
      course: Joi.string().required(),
      final_grade: Joi.number().precision(2).min(0).required(),
      subject: Joi.string().required(),
    },
  }),
  async (req, res, next) => {
    try {
      await studentsController.create(req, res, next);
    } catch (err) {
      next(err);
    }
  }
);

studentsRouter.put('/:id',
  celebrate({
    [Segments.PARAMS]: {
      id: Joi.string().uuid().required(),
    },
    [Segments.BODY]: {
      name: Joi.string().required(),
      age: Joi.number().min(0).required(),
      course: Joi.string().required(),
      final_grade: Joi.number().precision(2).min(0).required(),
      subject: Joi.string().required(),
    },
  }),
  async (req, res, next) => {
    try {
      await studentsController.update(req, res, next);
    } catch (err) {
      next(err);
    }
  }
);

studentsRouter.delete(
  '/:id',
  celebrate({
    [Segments.PARAMS]: {
      id: Joi.string().uuid().required(),
    },
  }),
  async (req, res, next) => {
    try {
      await studentsController.delete(req, res, next);
    } catch (err) {
      next(err);
    }
  }
);

export default studentsRouter;