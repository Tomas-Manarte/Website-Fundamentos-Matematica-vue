/* Archived copy of doors.js - moved for cleanup */
/* Original: src/components/pages/2_Logic/MontyHall/doors.js */

class Door {
  constructor(num, prize, x, y){
    this.number = num
    this.has_prize=prize
    this.opened = false
    
    this.position = createVector(x,y)
    this.width = 50
    this.height = 75
  }
  
  get_prize(){
    return this.has_prize
  }
  
  open(){
    this.opened = true
  }
  
  draw(){
    if (this.opened && !this.has_prize) {
      fill(255);
      stroke(0);
      strokeWeight(4);
    }
    else if (this.opened && this.has_prize) {
      fill(255, 255, 0);
      stroke(0);
      strokeWeight(4);
    }
    else {
      fill(0, 0, 255);
      stroke(0);
      strokeWeight(4);
    }
    rect(this.position.x-25, this.position.y-50, this.width, this.height);
  }
  
  is_clicked(mouse_x, mouse_y) {
    return mouse_x >= this.position.x-25 && mouse_x <= this.position.x-25 + this.width && mouse_y >= this.position.y-50 && mouse_y <= this.position.y-50 + this.height;
  }
}

let door_that_stays_closed = -1

let doors = []
let number_of_doors = 10

let prize = -1;

let selected_door = -1
let game_state = 'choosing'; // 'choosing', 'revealed', 'won', 'lost'

let win_count = 0
let loss_count = 0

function setup() {
  createCanvas(windowWidth, windowHeight);
  start();
}

function draw() {
  background(220);
  for (let door of doors) {
    door.draw()
  }
  
  textSize(24);
  textAlign(CENTER, TOP);
  fill(0);
  noStroke();
  if (game_state == 'choosing') {
    text("Choose a door", width / 2, height / 4);
  }
  else if (game_state == 'revealed'){
    text("Do you want to switch the door?", width / 2, height / 4);
  }
  else if (game_state == 'won'){
    text("You won!", width / 2, height / 4);
  }
  else {
    text("You lost...", width / 2, height / 4);
  }
  
  textSize(24);
  textAlign(LEFT, TOP);
  fill(0);
  text("Times won: " + win_count, 12, windowHeight-72);
  text("Times lost: " + loss_count, 12, windowHeight-48);
  text("Win ratio: " + (win_count/(win_count + loss_count) * 100) + "%", 12, windowHeight-24);
  
  if (current_iteration < number_of_iterations) {
    iterate();
  }
}

function choose_door(door_num) {
  // If the player chooses the right door
  if (doors[door_num].get_prize()) {
    let random_closed = int(random(0, number_of_doors))
    while (random_closed == door_num){
      random_closed = int(random(0, number_of_doors))
    }
    door_that_stays_closed = random_closed
    for (let door of doors) {
      if (door.number != door_num && door.number != random_closed) {
        door.open();
      }
    }
  }
  // If the player chooses a wrong door
  else{
    for (let door of doors) {
      if (!door.get_prize() && door.number != door_num) {
          door.open();
      }
      else if (door.get_prize()) {
        door_that_stays_closed = door.number
      }
    }
  }
  game_state = 'revealed'
}

function switch_door(door_num) {
  door = doors[door_num]
  door.open();
  if (door.get_prize()){
    game_state = 'won';
    win_count += 1
  }
  else {
    game_state = 'lost';
    loss_count += 1
  }
}

function start(){
  doors = []
  
  prize = int(random(0, number_of_doors));
  selected_door = -1
  door_that_stays_closed = -1
  game_state = 'choosing'
  
  let x_iteration = width/(number_of_doors+1);
  let x = x_iteration
  let y = height/2;
  
  for (let i = 0; i < number_of_doors; i++) {
    if (i == prize) {
      doors.push(new Door(i, true, x, y));
    }
    else {
      doors.push(new Door(i, false, x, y));
    }
    x += x_iteration;
  }
}

function iterate() {
    if (game_state == 'choosing'){
      choose_door(int(random(0,number_of_doors)))
    }
    else if (game_state == 'revealed'){
      switch_door(door_that_stays_closed)
    }
    else {
      current_iteration += 1;
      start();
    }
}
