let x,y,d;
let offset = 0;
let numcircles = 10;
let linesize;
let spacing;
let offSetAmount;
let coclorPalette = ['#2b1aeaff', '#0e2160ff', '#69c1e9ff', '#74dfe3ff', '#86ebc3ff', '#e4ef7eff', '#dde76cff', '#fcbf49', '#ead55eff', '#f1ad1aff'];

function setup() {

  // Create a canvas that fills the entire browser window
  createCanvas(windowWidth, windowHeight);
  background('#ffffffff');

  x = width/2;
  y = height/2;

  d = width;
  spacing = d/numcircles;
  offSetAmount = spacing;

}

function draw() {

  d = width;
  offset = 0;
  spacing = d/numcircles;
  offSetAmount = spacing;

for (let i = 0; i < numcircles; i++)
{
  fill (coclorPalette[i]);
  ellipse(x + offset, y, d);
  d = d - spacing;
  
  offset += offSetAmount;

  if(offset > spacing || offset < -spacing)
  {
    offSetAmount = offSetAmount * -1;
  }
}
}