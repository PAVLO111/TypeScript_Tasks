'use strict';

console.log('Hello World!!!');
// ===========================
// ----------------------------- Rake garden -------------------------
// ------------------------- My -------------------------

const garden = 'gravel rock slug ant gravel snail rock';

function rakeGarden(garden) {
  const arr = garden.split(' ');
  const res = [];

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === ' ') {
      res.push('gravel');
    }
    if (arr[i] === 'gravel' || arr[i] === 'rock') {
      res.push(arr[i]);
    } else {
      res.push('gravel');
    }
  }

  return res.join(' ');
}

// ------------------------ Mate ------------------------

function rakeGarden(garden) {
  return garden
    .split(' ')
    .map(item => item === 'rock' ? 'rock' : 'gravel')
    .join(' ');
}

console.log(
  rakeGarden(garden),   // === 'gravel rock gravel gravel gravel gravel rock'
  // rakeGarden(''),       // === 'gravel'
  // rakeGarden(' '),      // === 'gravel gravel'
);
