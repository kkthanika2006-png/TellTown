const mongoose = require('mongoose');

const issueSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide an issue title'],
      trim: true,
      maxlength: 120
    },
    description: {
      type: String,
      required: [true, 'Please describe the issue or hazard'],
      trim: true,
      maxlength: 1500
    },
    category: {
      type: String,
      required: true,
      enum: ['Pothole', 'Streetlight', 'Water Leak', 'Sanitation', 'Traffic Hazard', 'Other'],
      default: 'Other'
    },
    severity: {
      type: String,
      required: true,
      enum: ['Low', 'Medium', 'High', 'Critical'],
      default: 'Medium'
    },
    status: {
      type: String,
      required: true,
      enum: ['Reported', 'In Progress', 'Resolved'],
      default: 'Reported'
    },
    location: {
      type: String,
      required: [true, 'Please provide a street, landmark, or area'],
      trim: true,
      maxlength: 160
    },
    reportedBy: {
      type: String,
      trim: true,
      maxlength: 80,
      default: 'Anonymous Neighbor'
    },
    upvotes: {
      type: Number,
      default: 0,
      min: 0
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Issue', issueSchema);
