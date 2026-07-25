require('dotenv').config();
const express = require('express');
const cors = require('cors');
const supabase = require('./services/supabase');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Get messages from guestbook
app.get('/api/messages', async (req, res) => {
  if (!supabase) {
    return res.json([
      { id: 1, name: 'Admin', message: 'Welcome to the guestbook! Set up Supabase to save messages. ❤️', created_at: new Date().toISOString() }
    ]);
  }
  try {
    const { data, error } = await supabase
      .from('messages')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error("Supabase Error:", error);
      return res.status(500).json({ error: error.message });
    }
    
    res.json(data || []);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch messages' });
  }
});

// Post a new message to guestbook
app.post('/api/messages', async (req, res) => {
  const { name, message } = req.body;
  if (!name || !message) {
    return res.status(400).json({ error: 'Name and message are required' });
  }

  if (!supabase) {
    return res.status(503).json({ error: 'Guestbook not configured yet. Please set up Supabase.' });
  }

  try {
    const { data, error } = await supabase
      .from('messages')
      .insert([{ name, message }])
      .select();

    if (error) {
      console.error("Supabase Error:", error);
      return res.status(500).json({ error: error.message });
    }

    res.status(201).json(data[0]);
  } catch (err) {
    res.status(500).json({ error: 'Failed to save message' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
