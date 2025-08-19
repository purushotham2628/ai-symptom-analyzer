import mongoose from 'mongoose'

const querySchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
    index: true
  },
  symptoms: {
    type: String,
    required: true,
    trim: true,
    maxlength: 2000
  },
  age: {
    type: Number,
    min: 1,
    max: 120
  },
  gender: {
    type: String,
    enum: ['male', 'female', 'other'],
    lowercase: true
  },
  analysis: {
    possibleConditions: [{
      name: String,
      description: String,
      probability: Number
    }],
    severity: {
      type: String,
      enum: ['low', 'medium', 'high'],
      default: 'medium'
    },
    urgency: {
      type: String,
      enum: ['low', 'medium', 'high'],
      default: 'medium'
    },
    recommendations: [String],
    disclaimer: String
  },
  timestamp: {
    type: Date,
    default: Date.now,
    index: true
  }
}, {
  timestamps: true
})

// Index for efficient queries
querySchema.index({ userId: 1, timestamp: -1 })

// Virtual for formatted timestamp
querySchema.virtual('formattedTimestamp').get(function() {
  return this.timestamp.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
})

// Ensure virtual fields are serialized
querySchema.set('toJSON', {
  virtuals: true,
  transform: function(doc, ret) {
    delete ret.__v
    return ret
  }
})

const Query = mongoose.model('Query', querySchema)

export default Query