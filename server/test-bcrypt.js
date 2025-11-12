import bcryptjs from 'bcryptjs';

async function test() {
  try {
    const salt = await bcryptjs.genSalt(10);
    console.log('Salt generated:', salt);
    
    const hash = await bcryptjs.hash('password123', salt);
    console.log('Hash created:', hash);
    
    const match = await bcryptjs.compare('password123', hash);
    console.log('Match result:', match);
  } catch (err) {
    console.error('Error:', err.message);
  }
  process.exit(0);
}

test();
