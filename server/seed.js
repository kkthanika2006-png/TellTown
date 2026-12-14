const path = require('path');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const Issue = require('./models/Issue');

dotenv.config({ path: path.join(__dirname, '.env') });

const issues = [
  {
    title: 'Deep pothole near the school crossing',
    description: 'A deep pothole has opened in the right lane beside the school crossing and is forcing drivers to swerve.',
    category: 'Pothole',
    severity: 'High',
    status: 'In Progress',
    location: 'Oak Street at 3rd Avenue',
    reportedBy: 'Maya Patel'
  },
  {
    title: 'Streetlight out on the riverside path',
    description: 'The lamp beside the riverside path has been out for several nights, leaving the walkway dark after sunset.',
    category: 'Streetlight',
    severity: 'Medium',
    status: 'Reported',
    location: 'Riverside Walk near Mill Bridge',
    reportedBy: 'Jordan Lee'
  },
  {
    title: 'Water leaking from a cracked main',
    description: 'Water is steadily bubbling up through a crack in the pavement and running down the block.',
    category: 'Water Leak',
    severity: 'Critical',
    status: 'In Progress',
    location: '1200 block of Cedar Avenue',
    reportedBy: 'Elena Garcia'
  },
  {
    title: 'Overflowing public bins at the park entrance',
    description: 'Several public bins are overflowing and litter is spreading onto the nearby footpath.',
    category: 'Sanitation',
    severity: 'Low',
    status: 'Resolved',
    location: 'Maple Park, north entrance',
    reportedBy: 'Sam Wilson'
  },
  {
    title: 'Traffic signal timing creates a dangerous turn',
    description: 'The left-turn signal ends before approaching pedestrians can clear the crosswalk during the evening rush.',
    category: 'Traffic Hazard',
    severity: 'High',
    status: 'Reported',
    location: 'Central Boulevard and Pine Street',
    reportedBy: 'Avery Brooks'
  },
  {
    title: 'Loose pavement around a repaired pothole',
    description: 'The recent patch is breaking apart and loose gravel is collecting in the bike lane.',
    category: 'Pothole',
    severity: 'Medium',
    status: 'Resolved',
    location: 'Westfield Road near the library',
    reportedBy: 'Noah Kim'
  }
];

async function seed() {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error('MONGO_URI is not set in server/.env');
    }

    await mongoose.connect(process.env.MONGO_URI);
    await Issue.deleteMany({});
    const seededIssues = await Issue.insertMany(issues);
    console.log(`Seeded ${seededIssues.length} issues.`);
  } finally {
    await mongoose.disconnect();
  }
}

seed().catch((error) => {
  console.error('Failed to seed issues:', error);
  process.exitCode = 1;
});
