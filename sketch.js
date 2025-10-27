let stars = [];
let clouds = [];

function setup() {
  createCanvas(windowWidth, windowHeight);
  frameRate(30);
  textFont('Helvetica, Arial, sans-serif');
  textAlign(CENTER, CENTER);
  noStroke();

  // Initialize stars
  for (let i = 0; i < 150; i++) {
    stars.push({
      x: random(width),
      y: random(height),
      size: random(1, 7),
      opacity: random(100, 255),
      twinkleSpeed: random(0.01, 0.05)
    });
  }

  // Initialize cloud text
  for (let i = 0; i < 20; i++) {
    clouds.push({
      x: random(width),
      y: random(height / 2),
      size: random(24, 80),
      opacity: random(50, 150),
      speed: random(0.2, 0.8)
    });
  }
}

function draw() {
  // ====== TIME SETUP ======
  const now = new Date();
  const options = { timeZone: 'America/New_York', hour12: false };
  const etDate = new Date(now.toLocaleString('en-US', options));
  const hours = etDate.getHours();
  const minutes = etDate.getMinutes();
  const seconds = etDate.getSeconds();
  const totalSeconds = hours * 3600 + minutes * 60 + seconds;

  // ====== BACKGROUND GRADIENT ANIMATION ======
  const startTime = 8 * 3600;  // 8:00 AM
  const endTime = 20 * 3600;   // 8:00 PM

  const morningColor = color(255, 219, 245);
  const eveningColor = color(71, 28, 97);

  let t;
  if (totalSeconds < startTime) {
    t = map(totalSeconds, 0, startTime, 1, 0, true);
  } else if (totalSeconds > endTime) {
    t = map(totalSeconds, endTime, 24 * 3600, 1, 0, true);
  } else {
    t = map(totalSeconds, startTime, endTime, 0, 1, true);
  }

  const bgColor = lerpColor(morningColor, eveningColor, t);
  background(bgColor);

  // ====== CIRCLE ANIMATION ======
  const totalDaySeconds = 24 * 3600;
  const yPos = map(totalSeconds, 0, totalDaySeconds, 0, height);
  fill(255, 228, 153);
  ellipse(width / 2, yPos, min(width, height) * 0.1);

  // ====== STARS (8PM–7:59AM) ======
  if (hours >= 20 || hours < 8) {
    for (let s of stars) {
      let twinkle = sin(frameCount * s.twinkleSpeed + s.x) * 100;
      fill(255, 255, 255, s.opacity + twinkle);
      ellipse(s.x, s.y, s.size);
    }
  }

  // ====== CLOUD TEXT (8AM–7:59PM) ======
  if (hours >= 8 && hours < 20) {
    textAlign(CENTER, CENTER);
    for (let c of clouds) {
      fill(180, 180, 180, c.opacity);
      textSize(c.size);
      text("☁︎‎‎‧₊˚", c.x, c.y);

      c.x += c.speed;
      if (c.x > width + 100) {
        c.x = -100;
        c.y = random(height / 2);
        c.size = random(24, 80);
        c.opacity = random(50, 150);
        c.speed = random(0.2, 0.8);
      }
    }
  }

  // ====== EXISTING TIME DISPLAY ======
  fill(0);
  const et = getEasternTimeString();
  const base = min(width, height);
  const sz = constrain(floor(base * 0.12), 12, 30);
  textSize(sz);
  text(et, width / 2, height / 2);
}

// returns formatted time string like "02:34:07 PM — Oct 20, 2025"
function getEasternTimeString() {
  const now = new Date();

  const timeFormatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/New_York',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true
  });

  const dateFormatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/New_York',
    month: 'short',
    day: '2-digit',
    year: 'numeric'
  });

  const time = timeFormatter.format(now);
  const date = dateFormatter.format(now);

  return `${time} ${date}`;
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}