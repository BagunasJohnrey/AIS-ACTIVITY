import express from "express";
import * as StudentProfileController from "../controllers/studentProfileController.js";

const profileRoutes = express.Router();

profileRoutes.get('/:id', StudentProfileController.getStudentById);

export default profileRoutes;