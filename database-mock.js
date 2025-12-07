// Mock database for local development
const mockChallenges = [
  {
    id: 1,
    left_label: 'Pizza',
    right_label: 'Sushi',
    left_image: 'https://www.themealdb.com/images/media/meals/x0lk931587671540.jpg',
    right_image: 'https://www.themealdb.com/images/media/meals/g046bb1663960946.jpg',
    created_at: new Date()
  },
  {
    id: 2,
    left_label: 'Tacos',
    right_label: 'Hamburger',
    left_image: 'https://www.themealdb.com/images/media/meals/ypxvwv1505333929.jpg',
    right_image: 'https://www.themealdb.com/images/media/meals/k420tj1585565244.jpg',
    created_at: new Date()
  },
  {
    id: 3,
    left_label: 'Pasta',
    right_label: 'Ramen',
    left_image: 'https://www.themealdb.com/images/media/meals/wvqpwt1468339226.jpg',
    right_image: 'https://images.unsplash.com/photo-1591325418441-ff678baf78ef?q=80&w=3474&auto=format&fit=crop',
    created_at: new Date()
  }
];

const mockVotes = [];

export const mockDb = {
  query: async (sql, params) => {
    // Random challenge
    if (sql.includes('ORDER BY RANDOM()')) {
      const randomChallenge = mockChallenges[Math.floor(Math.random() * mockChallenges.length)];
      return { rows: [randomChallenge] };
    }

    // Insert vote
    if (sql.includes('INSERT INTO votes')) {
      const [challengeId, ipHash, choice] = params;
      mockVotes.push({ challenge_id: challengeId, ip_address_hash: ipHash, choice });
      return { rows: [] };
    }

    // Check previous vote
    if (sql.includes('SELECT 1 FROM votes')) {
      const [challengeId, ipHash] = params;
      const vote = mockVotes.find(v => v.challenge_id == challengeId && v.ip_address_hash === ipHash);
      return { rows: vote ? [{ "?column?": 1 }] : [] };
    }

    // Count votes
    if (sql.includes('COUNT(*) AS total_votes')) {
      const [challengeId] = params;
      const votes = mockVotes.filter(v => v.challenge_id == challengeId);
      const leftVotes = votes.filter(v => v.choice === 'left').length;
      const rightVotes = votes.filter(v => v.choice === 'right').length;

      return {
        rows: [{
          total_votes: votes.length.toString(),
          left_votes: leftVotes.toString(),
          right_votes: rightVotes.toString()
        }]
      };
    }

    return { rows: [] };
  }
};

export async function getMockDb() {
  console.log('📦 Using MOCK database (development mode)');
  return mockDb;
}
