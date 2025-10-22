let mySong, amp, level, SpongeBobSize;
let img, img1, img2, img3, img4, img5, img6, img7, img8, img9, img10, img11, img12, img13, img14, img15;
let SpongeBobs = []
let randomSpongeBobs;

let SpongeBobX = 378;
let SpongeBobY = 270; 
let SpongeBobSpeedX = 0;
let SpongeBobSpeedY = 0;

let bounce = 0

let SpongeTint = 255

let xSpongePos = -60
let ySpongePos = -60
let xSpongePos2 = -60
let ySpongePos2 = -60
let bobSpeed = 0
let bobSpeed2 = 0
let bobSpeed3 = 0
let bobSpeed4 = 0

function preload() {
  mySong = loadSound('assets/12thStreetRag.mp3');

}

function setup() {
  createCanvas(800, 540);

  mySong.addCue(4, moveSquare, 5);
  mySong.addCue(15, moveSpongebob, 2)
  mySong.addCue(30, moveSpongebob2, 2)
  mySong.addCue(50, moveSpongebob3, 2)
  mySong.addCue(80, moveSpongebob4, 2)

  img = loadImage("assets/SpongeBobBG.jpg");
  img1 = loadImage("assets/SpongeBob1.png");
  img2 = loadImage("assets/SpongeBob2.png");
  img3 = loadImage("assets/SpongeBob3.png");
  img4 = loadImage("assets/SpongeBob4.png");
  img5 = loadImage("assets/SpongeBob5.png");
  img6 = loadImage("assets/SpongeBob6.png");
  img7 = loadImage("assets/SpongeBob7.png");
  img8 = loadImage("assets/SpongeBob8.png");
  img9 = loadImage("assets/SpongeBob9.png");
  img10 = loadImage("assets/SpongeBob10.png");
  img11 = loadImage("assets/SpongeBob11.png");
  img12 = loadImage("assets/SpongeBob12.png");
  img13 = loadImage("assets/SpongeBob13.png");
  img14 = loadImage("assets/SpongeBob14.png");
  img15 = loadImage("assets/SpongeBob15.png");

  amp = new p5.Amplitude();
  SpongeBobSize = 0

  SpongeBobs = [img1, img2, img3, img4, img5, img6, img7, img8, img9, img10, img11, img12, img13, img14, img15]
}

function draw() {
  randomSpongeBobs = random(SpongeBobs)
  
  //background secret
  push()
  scale(17)
  image(img13, -1, 0)
  pop()

  //background
  push()
  scale(0.5)
  tint (255,255,255, SpongeTint)
  image (img, -150, 0)
  pop()

  //amp
  level = amp.getLevel();
  SpongeBobSize = map(level, 0, 1, 50, 125);

  //square
  fill(255, 255, 0)
  square(SpongeBobX, SpongeBobY, SpongeBobSize)

  //movement
  SpongeBobX += SpongeBobSpeedX
  SpongeBobY += SpongeBobSpeedY

  //bounce + revealer
  if (SpongeBobX <= 0 || SpongeBobX >= width - SpongeBobSize) {
    SpongeBobSpeedX *= -1;
    bounce += 1
    if (bounce % 1 === 0){
      push()
      image(randomSpongeBobs, random(25, 775), random(25, 515))
      pop()
      SpongeTint += -1.5
    }
  }

  if (SpongeBobY <= 0 || SpongeBobY >= height - SpongeBobSize) {
    SpongeBobSpeedY *= -1;
    bounce += 1
    if (bounce % 1 === 0){
      push()
      image(randomSpongeBobs, random(25, 775), random(25, 515))
      pop()
      SpongeTint += -1.5
    }
  }

  //moving spongebobs
  image(img1, xSpongePos, 10)
  xSpongePos += bobSpeed

  image(img14, 550, ySpongePos)
  ySpongePos += bobSpeed2

  image(randomSpongeBobs, xSpongePos2, 300)
  xSpongePos2 += bobSpeed3

  image(randomSpongeBobs, random(300,400), ySpongePos2)
  ySpongePos2 += bobSpeed4
  
}

//play
function keyPressed() {
   if (keyPressed = ' '){
   mySong.play()
   }
}

//movement cues
function moveSquare(speed) {
  SpongeBobSpeedX = speed
  SpongeBobSpeedY = speed
}

function moveSpongebob(speed) {
bobSpeed = speed
}

function moveSpongebob2(speed) {
bobSpeed2 = speed
}

function moveSpongebob3(speed) {
bobSpeed3 = speed
}

function moveSpongebob4(speed) {
bobSpeed4 = speed
}