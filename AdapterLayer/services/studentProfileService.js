import * as StudentProfileAdapter from '../adapters/studentProfileAdapter.js';

export const getStudentById = async (id) => {
    return await StudentProfileAdapter.getStudentById(id);
};