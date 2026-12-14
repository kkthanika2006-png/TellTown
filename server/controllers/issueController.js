const mongoose = require('mongoose');
const Issue = require('../models/Issue');

const escapeRegex = (str = '') => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

const getIssues = async (req, res, next) => {
  try {
    const { status, category, severity, search, sort = 'newest' } = req.query;
    const filter = {};

    if (status && status !== 'All') filter.status = status;
    if (category && category !== 'All') filter.category = category;
    if (severity && severity !== 'All') filter.severity = severity;

    if (search && search.trim()) {
      const safePattern = new RegExp(escapeRegex(search.trim()), 'i');
      filter.$or = [
        { title: safePattern },
        { description: safePattern },
        { location: safePattern }
      ];
    }

    const sortMap = {
      newest: { createdAt: -1 },
      oldest: { createdAt: 1 },
      upvotes: { upvotes: -1, createdAt: -1 }
    };

    const issues = await Issue.find(filter).sort(sortMap[sort] || sortMap.newest);
    res.json(issues);
  } catch (error) {
    next(error);
  }
};

const getIssueStats = async (req, res, next) => {
  try {
    const [total, reported, inProgress, resolved, byCategory] = await Promise.all([
      Issue.countDocuments(),
      Issue.countDocuments({ status: 'Reported' }),
      Issue.countDocuments({ status: 'In Progress' }),
      Issue.countDocuments({ status: 'Resolved' }),
      Issue.aggregate([
        { $group: { _id: '$category', count: { $sum: 1 } } },
        { $sort: { count: -1 } }
      ])
    ]);

    res.json({ total, reported, inProgress, resolved, byCategory });
  } catch (error) {
    next(error);
  }
};

const validateIssueInput = (body) => {
  for (const field of ['title', 'description', 'location']) {
    if (typeof body[field] === 'string' && body[field].trim() === '') {
      return `The ${field} field cannot be blank.`;
    }
  }

  for (const field of ['category', 'severity', 'status']) {
    if (body[field] !== undefined) {
      const allowedValues = Issue.schema.path(field).enumValues;
      if (!allowedValues.includes(body[field])) {
        return `Invalid ${field}. Allowed values: ${allowedValues.join(', ')}.`;
      }
    }
  }

  return null;
};

const createIssue = async (req, res, next) => {
  try {
    const { title, description, category, severity, status, location, reportedBy } = req.body;
    const validationMessage = validateIssueInput(req.body);
    if (validationMessage) {
      return res.status(400).json({ message: validationMessage });
    }
    const issue = await Issue.create({
      title,
      description,
      category,
      severity,
      status,
      location,
      reportedBy: reportedBy && reportedBy.trim() ? reportedBy.trim() : 'Anonymous Neighbor'
    });
    res.status(201).json(issue);
  } catch (error) {
    next(error);
  }
};

const updateIssue = async (req, res, next) => {
  try {
    const validationMessage = validateIssueInput(req.body);
    if (validationMessage) {
      return res.status(400).json({ message: validationMessage });
    }
    const { id } = req.params;
    if (!isValidId(id)) {
      return res.status(400).json({ message: 'Invalid issue ID format' });
    }

    const allowedFields = ['title', 'description', 'category', 'severity', 'status', 'location'];
    const updates = {};
    for (const key of allowedFields) {
      if (req.body[key] !== undefined) updates[key] = req.body[key];
    }

    const updated = await Issue.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true
    });

    if (!updated) {
      return res.status(404).json({ message: 'Issue not found' });
    }

    res.json(updated);
  } catch (error) {
    next(error);
  }
};

const upvoteIssue = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidId(id)) {
      return res.status(400).json({ message: 'Invalid issue ID format' });
    }

    const updated = await Issue.findByIdAndUpdate(
      id,
      { $inc: { upvotes: 1 } },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: 'Issue not found' });
    }

    res.json(updated);
  } catch (error) {
    next(error);
  }
};

const deleteIssue = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidId(id)) {
      return res.status(400).json({ message: 'Invalid issue ID format' });
    }

    const deleted = await Issue.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ message: 'Issue not found' });
    }

    res.json({ message: 'Issue deleted', id: deleted._id });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getIssues,
  getIssueStats,
  createIssue,
  updateIssue,
  upvoteIssue,
  deleteIssue
};
