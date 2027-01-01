/**
 * Seeds initial demo accounts and sample campus data.
 * Run with: npm run seed (from server/ directory)
 * Safe to re-run: skips records if admin already exists.
 */
const mongoose = require('mongoose');
const env = require('./config/env');
const User = require('./modules/auth/user.model');
const { Complaint } = require('./modules/complaints/complaint.model');
const { Post } = require('./modules/community/post.model');
const { LostFoundItem } = require('./modules/lostFound/item.model');

async function seed() {
  await mongoose.connect(env.mongoUri);
  console.log('Connected to MongoDB for seeding...');

  const adminEmail = 'admin@campusconnect.edu';
  let admin = await User.findOne({ email: adminEmail });
  if (!admin) {
    admin = await User.create({
      name: 'Campus Admin',
      email: adminEmail,
      password: 'Password123!',
      role: 'admin',
      department: 'Administration',
    });
    console.log('Created admin account: admin@campusconnect.edu / Password123!');
  }

  const studentEmail = 'ananya@campusconnect.edu';
  let student = await User.findOne({ email: studentEmail });
  if (!student) {
    student = await User.create({
      name: 'Ananya Sharma',
      email: studentEmail,
      password: 'Password123!',
      role: 'student',
      department: 'Computer Science',
      year: '3rd Year',
      phone: '9876543210',
      studentId: 'CS2024018',
    });
    console.log('Created student account: ananya@campusconnect.edu / Password123!');
  }

  const student2Email = 'rohan@campusconnect.edu';
  let student2 = await User.findOne({ email: student2Email });
  if (!student2) {
    student2 = await User.create({
      name: 'Rohan Verma',
      email: student2Email,
      password: 'Password123!',
      role: 'student',
      department: 'Electronics',
      year: '2nd Year',
      phone: '9876501234',
      studentId: 'EC2025042',
    });
  }

  const complaintCount = await Complaint.countDocuments();
  if (complaintCount === 0) {
    await Complaint.insertMany([
      {
        title: 'Weak Wi-Fi signal in Reading Room 2',
        description: 'The Wi-Fi connection keeps dropping every 10 minutes on the second floor of the central library, especially during evening study hours.',
        category: 'Wi-Fi',
        location: 'Central Library, 2nd Floor',
        status: 'In Progress',
        adminNote: 'IT team is inspecting the access point firmware this week.',
        submittedBy: student._id,
      },
      {
        title: 'Projector flickering in Room B-204',
        description: 'The classroom projector turns green and flickers intermittently during morning lectures, making slides difficult to read.',
        category: 'Classrooms',
        location: 'Block B, Room 204',
        status: 'Pending',
        submittedBy: student._id,
      },
      {
        title: 'Broken tap in 1st floor washroom',
        description: 'The left sink tap in the men’s washroom near the electronics lab is leaking continuously and wasting water.',
        category: 'Washrooms',
        location: 'Block A, 1st Floor',
        status: 'Resolved',
        adminNote: 'Maintenance replaced the washer and valve.',
        submittedBy: student2._id,
      },
    ]);
    console.log('Seeded sample complaints.');
  }

  const postCount = await Post.countDocuments();
  if (postCount === 0) {
    await Post.insertMany([
      {
        title: 'Best resources to prepare for Operating Systems mid-sem?',
        content: 'Can anyone recommend concise notes or video playlists covering CPU scheduling, deadlocks, and virtual memory before next week?',
        category: 'Question',
        tags: ['os', 'exams', 'cse'],
        author: student._id,
        likes: [student2._id],
        comments: [
          {
            author: student2._id,
            text: 'Check out Neso Academy on YouTube for deadlocks and banker algorithm — super clear!',
          },
        ],
      },
      {
        title: 'Study group forming for Data Structures & Algorithms',
        content: 'We meet every Tuesday and Thursday at 5 PM in the library discussion zone to solve graph and DP problems together. Anyone is welcome!',
        category: 'Study Tip',
        tags: ['dsa', 'study-group'],
        author: student2._id,
        likes: [student._id],
        comments: [],
      },
    ]);
    console.log('Seeded sample community posts.');
  }

  const itemCount = await LostFoundItem.countDocuments();
  if (itemCount === 0) {
    await LostFoundItem.insertMany([
      {
        type: 'lost',
        itemName: 'Blue Milton Water Bottle',
        description: 'Matte navy blue stainless steel bottle with a small white sticker on the cap.',
        location: 'Main Auditorium',
        contactNote: 'Please message me or drop it at the CS department office.',
        status: 'open',
        postedBy: student._id,
      },
      {
        type: 'found',
        itemName: 'Scientific Calculator (Casio fx-991EX)',
        description: 'Found on the last bench after the Signals & Systems lecture. Has initials written inside the cover.',
        location: 'Block C, Room 108',
        contactNote: 'Verify the initials to collect it.',
        status: 'open',
        postedBy: student2._id,
      },
    ]);
    console.log('Seeded sample lost & found items.');
  }

  console.log('Seeding completed.');
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
