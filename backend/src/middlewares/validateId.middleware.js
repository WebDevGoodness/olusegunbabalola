
import mongoose from 'mongoose';

const validateId = (req, res, next, id) => {
    if (!mongoose.isValidObjectId(id)) {
        return res.status(400).json({
            success: false,
            message: 'Invalid ID.',
        });
    }

    next();
};

export default validateId;