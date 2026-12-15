import mongoose from 'mongoose';

const blackListTokenSchema = new mongoose.Schema({
    token: {
        type: String,
        required: [true, 'Token is required'],
    }
},{
    timestamps: true
});

const blackListTokenModel = mongoose.model('blackListTokens', blackListTokenSchema);

export default blackListTokenModel;