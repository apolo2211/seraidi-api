// server/models/Request.js
const mongoose = require('mongoose');

const requestSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Le titre est requis'],
        trim: true,
        minlength: [5, 'Le titre doit avoir au moins 5 caractères'],
        maxlength: [100, 'Le titre ne peut pas dépasser 100 caractères']
    },
    description: {
        type: String,
        required: [true, 'La description est requise'],
        minlength: [10, 'La description doit avoir au moins 10 caractères'],
        maxlength: [1000, 'La description ne peut pas dépasser 1000 caractères']
    },
    category: {
        type: String,
        required: true,
        enum: ['medical', 'education', 'transport', 'translation', 'technical', 'shopping', 'administrative', 'other']
    },
    urgency: {
        type: String,
        enum: ['low', 'medium', 'high', 'emergency'],
        default: 'medium'
    },
    status: {
        type: String,
        enum: ['open', 'assigned', 'in_progress', 'completed', 'cancelled'],
        default: 'open'
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    assignedTo: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    location: {
        address: String,
        city: String,
        country: String,
        coordinates: {
            lat: Number,
            lng: Number
        }
    },
    contactInfo: {
        phone: String,
        email: String
    },
    preferredTime: {
        start: Date,
        end: Date
    },
    attachments: [{
        name: String,
        url: String,
        type: String
    }],
    tags: [String],
    views: {
        type: Number,
        default: 0
    },
    applications: [{
        volunteer: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User'
        },
        message: String,
        status: {
            type: String,
            enum: ['pending', 'accepted', 'rejected'],
            default: 'pending'
        },
        appliedAt: {
            type: Date,
            default: Date.now
        }
    }],
    completedAt: Date,
    review: {
        rating: Number,
        comment: String,
        by: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User'
        }
    }
}, {
    timestamps: true
});

// Index pour la recherche
requestSchema.index({ title: 'text', description: 'text' });
requestSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('Request', requestSchema);