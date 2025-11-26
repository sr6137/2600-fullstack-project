const router = require('express').Router();
const Post = require('../../models/Post');

// list posts
router.get('/', async (_req, res) => {
  const posts = await Post.find().sort({ createdAt: -1 });
  res.json(posts);
});

// create post
router.post('/', async (req, res) => {
  const { petName, petType, caption, imageUrl, author } = req.body;
  if (!petName || !petType) {
    return res.status(400).json({ message: 'Pet name and type are required.' });
  }

  try {
    const post = await Post.create({ petName, petType, caption, imageUrl, author });
    res.status(201).json(post);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
