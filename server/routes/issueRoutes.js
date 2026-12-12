const express = require('express');
const router = express.Router();
const {
  getIssues,
  getIssueStats,
  createIssue,
  updateIssue,
  upvoteIssue,
  deleteIssue
} = require('../controllers/issueController');

router.get('/stats', getIssueStats);
router.route('/').get(getIssues).post(createIssue);
router.patch('/:id/upvote', upvoteIssue);
router.route('/:id').patch(updateIssue).delete(deleteIssue);

module.exports = router;
