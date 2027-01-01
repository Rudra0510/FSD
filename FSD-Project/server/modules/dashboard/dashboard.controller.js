const { Complaint } = require('../complaints/complaint.model');
const { Post } = require('../community/post.model');
const { Note } = require('../notes/note.model');
const { LostFoundItem } = require('../lostFound/item.model');
const User = require('../auth/user.model');
const asyncHandler = require('../../utils/asyncHandler');

// GET /api/dashboard/summary
const getSummary = asyncHandler(async (req, res) => {
  const isAdmin = req.user.role === 'admin';
  const complaintScope = isAdmin ? {} : { submittedBy: req.user._id };

  const [
    totalComplaints,
    pendingComplaints,
    inProgressComplaints,
    resolvedComplaints,
    recentComplaints,
    totalPosts,
    totalNotes,
    totalOpenItems,
    totalRecoveredItems,
    recentPosts,
    recentNotes,
    recentItems,
    myPosts,
    myNotes,
    myItems,
    totalStudents,
  ] = await Promise.all([
    Complaint.countDocuments(complaintScope),
    Complaint.countDocuments({ ...complaintScope, status: 'Pending' }),
    Complaint.countDocuments({ ...complaintScope, status: 'In Progress' }),
    Complaint.countDocuments({ ...complaintScope, status: 'Resolved' }),
    Complaint.find(complaintScope)
      .populate('submittedBy', 'name department')
      .sort({ createdAt: -1 })
      .limit(5),
    Post.countDocuments(),
    Note.countDocuments(),
    LostFoundItem.countDocuments({ status: 'open' }),
    LostFoundItem.countDocuments({ status: 'recovered' }),
    Post.find().populate('author', 'name role').sort({ createdAt: -1 }).limit(4),
    Note.find().populate('uploadedBy', 'name').sort({ createdAt: -1 }).limit(4),
    LostFoundItem.find().populate('postedBy', 'name').sort({ createdAt: -1 }).limit(4),
    Post.countDocuments({ author: req.user._id }),
    Note.countDocuments({ uploadedBy: req.user._id }),
    LostFoundItem.countDocuments({ postedBy: req.user._id }),
    isAdmin ? User.countDocuments({ role: 'student' }) : Promise.resolve(0),
  ]);

  res.json({
    success: true,
    stats: {
      complaints: {
        total: totalComplaints,
        pending: pendingComplaints,
        inProgress: inProgressComplaints,
        resolved: resolvedComplaints,
      },
      community: {
        totalPosts,
        myPosts,
      },
      notes: {
        totalNotes,
        myNotes,
      },
      lostFound: {
        openItems: totalOpenItems,
        recoveredItems: totalRecoveredItems,
        myItems,
      },
      ...(isAdmin ? { totalStudents } : {}),
    },
    recent: {
      complaints: recentComplaints,
      posts: recentPosts,
      notes: recentNotes,
      items: recentItems,
    },
  });
});

module.exports = { getSummary };
