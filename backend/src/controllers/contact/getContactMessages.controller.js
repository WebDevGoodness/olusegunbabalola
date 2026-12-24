
import ContactMessage from '../../models/contactMessage.model.js';

const getContactMessages = async (req, res) => {
    try {
                const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
        const limit = 10;

        const [messages, total] = await Promise.all([
            ContactMessage.find()
                .sort({ createdAt: -1 })
                .skip((page - 1) * limit)
                .limit(limit),
            ContactMessage.countDocuments(),
        ]);

        return res.status(200).json({
            success: true,
            count: total,
            totalPages: Math.max(Math.ceil(total / limit), 1),
            messages,
        });

    } catch (error) {
        console.error('Get contact messages error:', error.message);

        return res.status(500).json({
            success: false,
            message: 'Failed to retrieve contact messages.',
        });
    }
};

export default getContactMessages;