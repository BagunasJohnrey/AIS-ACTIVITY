import * as StudentProfileService from '../services/studentProfileService.js';

export const getStudentById = async (req, res) => {
    try {
        const studentId = req.params.id;
        const result = await StudentProfileService.getStudentById(studentId);
        
        res.status(200).json({
            success: true,
            data: result
        });
    } catch (error) {
        // We return a 404 here instead of 500 because the error thrown in the adapter means it wasn't found
        res.status(404).json({
            success: false,
            message: error.message
        });
    }
};