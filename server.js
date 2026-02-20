#!/usr/bin/env node

const server = require('./app');

const port = process.env.PORT || 3000;

server.listen(port, () => {
  console.log(`✨ YSRK VoiceCraft server running at http://localhost:${port}`);
});
