export default function(p) {
  console.info('monty: module loaded')
  class Door {
    constructor(num, prize, x, y, w = 80, h = 120){
      this.number = num
      this.has_prize = prize
      this.opened = false

      this.position = p.createVector(x,y)
      this.width = w
      this.height = h
    }

    get_prize(){
      return this.has_prize
    }

    open(){
      this.opened = true
    }

    draw(){
      if (this.opened && !this.has_prize) {
        p.fill(255);
        p.stroke(0);
        p.strokeWeight(4);
      }
      else if (this.opened && this.has_prize) {
        p.fill(255, 255, 0);
        p.stroke(0);
        p.strokeWeight(4);
      }
      else {
        p.fill(0, 0, 200);
        p.stroke(0);
        p.strokeWeight(4);
      }
      p.rect(this.position.x - this.width/2, this.position.y - this.height/2, this.width, this.height);
      p.fill(255);
      p.noStroke();
      p.textAlign(p.CENTER, p.CENTER);
      p.textSize(18);
      p.text(String(this.number+1), this.position.x, this.position.y);
    }

    is_clicked(mx, my) {
      return mx >= this.position.x - this.width/2 && mx <= this.position.x + this.width/2 && my >= this.position.y - this.height/2 && my <= this.position.y + this.height/2;
    }
  }

  let doors = []
  let number_of_doors = 3
  let prize = -1
  let restart_button_width = 140
  let restart_button_height = 44
  let restart_button_position = p.createVector(0,0)
  let selected_door = -1
  let game_state = 'choosing' // 'choosing', 'revealed', 'won', 'lost'
  let win_count = 0
  let loss_count = 0
  // detailed strategy statistics
  let switch_count = 0
  let switch_wins = 0
  let switch_losses = 0
  let stay_count = 0
  let stay_wins = 0
  let stay_losses = 0
  let number_of_iterations = 0

  function start(){
    doors = []
    prize = Math.floor(p.random(0, number_of_doors))
    selected_door = -1
    game_state = 'choosing'

    // layout: support multiple rows with at most 10 doors per row
    const maxPerRow = 10
    const cols = Math.min(number_of_doors, maxPerRow)
    const rows = Math.ceil(number_of_doors / cols)

    // calculate door size and gaps based on canvas
    const horizontalGapRatio = 0.12 // gap as fraction of door width
    const verticalGapRatio = 0.8 // vertical spacing multiplier

    // compute maximum door width that fits columns with gaps
    const availableW = p.width * 0.9 // leave 5% padding each side
    let doorW = Math.floor(availableW / (cols + (cols - 1) * horizontalGapRatio))
    doorW = Math.max(24, Math.min(120, doorW))
    const gapX = Math.floor(doorW * horizontalGapRatio)

    // compute door height from width (aspect ratio ~1.3), and vertical gaps
    let doorH = Math.floor(doorW * 1.3)
    let gapY = Math.floor(doorH * 0.5 * verticalGapRatio)

    // compute total grid size and ensure it fits vertically; if not, scale down doors
    let totalGridW = cols * doorW + (cols - 1) * gapX
    let totalGridH = rows * doorH + (rows - 1) * gapY
    const availableH = Math.floor(p.height * 0.85)
    if (totalGridH > availableH) {
      const scale = availableH / totalGridH
      // allow smaller minimum sizes
      doorW = Math.max(12, Math.floor(doorW * scale))
      doorH = Math.max(16, Math.floor(doorH * scale))
      gapX = Math.max(2, Math.floor(doorW * horizontalGapRatio))
      gapY = Math.max(2, Math.floor(doorH * 0.5 * verticalGapRatio))
      totalGridW = cols * doorW + (cols - 1) * gapX
      totalGridH = rows * doorH + (rows - 1) * gapY
    }

    const startX = (p.width - totalGridW) / 2 + doorW / 2
    const startY = (p.height - totalGridH) / 2 + doorH / 2

    for (let i = 0; i < number_of_doors; i++){
      const r = Math.floor(i / cols)
      const c = i % cols
      const x = startX + c * (doorW + gapX)
      const y = startY + r * (doorH + gapY)
      doors.push(new Door(i, i === prize, x, y, doorW, doorH))
    }
    restart_button_position = p.createVector(p.width/2 - restart_button_width/2, p.height*0.75)
  }

  function show_restart_button(){
    p.fill(255, 80, 80);
    p.stroke(0);
    p.strokeWeight(1);
    p.rect(restart_button_position.x, restart_button_position.y, restart_button_width, restart_button_height, 10);

    p.fill(0);
    p.noStroke();
    p.textAlign(p.CENTER, p.CENTER);
    p.textSize(16);
    p.text("Jogar novamente", restart_button_position.x + restart_button_width/2, restart_button_position.y + restart_button_height/2);
  }

  function choose_door(door_num) {
    // host reveals all but one non-prize, non-chosen doors
    if (doors[door_num].get_prize()) {
      // player chose correct door -> host opens all other non-prize except one random
      let random_closed = Math.floor(p.random(0, number_of_doors))
      while (random_closed === door_num) random_closed = Math.floor(p.random(0, number_of_doors))
      for (let d of doors){
        if (d.number !== door_num && d.number !== random_closed) d.open()
      }
    } else {
      // player chose wrong door -> host opens all other wrong doors
      for (let d of doors){
        if (!d.get_prize() && d.number !== door_num) d.open()
      }
    }
  }

  function autoIteration(switchStrategy = true){
    // simulate one game and update both strategy stats
    const prizeIdx = Math.floor(p.random(0, number_of_doors))
    const pick = Math.floor(p.random(0, number_of_doors))

    // switching strategy: win if initial pick was wrong
    const switchWin = (pick !== prizeIdx)
    switch_count++
    if (switchWin) switch_wins++ ; else switch_losses++

    // staying strategy: win if initial pick was correct
    const stayWin = (pick === prizeIdx)
    stay_count++
    if (stayWin) stay_wins++ ; else stay_losses++

    // update aggregate depending on desired simulated strategy
    if (switchStrategy) {
      if (switchWin) win_count++ ; else loss_count++
    } else {
      if (stayWin) win_count++ ; else loss_count++
    }
  }

  p.setup = function(){
    // Use a fixed internal canvas size for predictable layout, then scale it to fit container
    const FIXED_W = 720
    const FIXED_H = 520
    p.createCanvas(FIXED_W, FIXED_H)

    // scale canvas visually to container width
    if (p.canvas && p.canvas.style) {
      p.canvas.style.width = '100%'
      p.canvas.style.height = 'auto'
      p.canvas.style.display = 'block'
      p.canvas.style.maxWidth = FIXED_W + 'px'
    }

    // set the parent container height to the displayed canvas height to avoid clipping
    try {
      const container = p._userNode || document.querySelector('.p5-container') || null
      requestAnimationFrame(() => {
        if (p.canvas && p.canvas.getBoundingClientRect && container && container.style) {
          const rect = p.canvas.getBoundingClientRect()
          container.style.height = Math.ceil(rect.height) + 8 + 'px'
          container.style.minHeight = Math.ceil(rect.height) + 8 + 'px'
        }
      })
    } catch (e) {}

    console.info('monty: setup fixed', FIXED_W, FIXED_H)
    start()
  }

  p.draw = function(){
    p.background(240)
    for (let door of doors) door.draw()

    p.textSize(24)
    p.textAlign(p.CENTER, p.TOP)
    p.fill(0)
    p.noStroke()
    if (game_state === 'choosing') p.text("Escolha uma porta", p.width/2, p.height*0.18)
    else if (game_state === 'revealed') p.text("Deseja trocar de porta?", p.width/2, p.height*0.18)
    else if (game_state === 'won') { p.text("Ganhou!", p.width/2, p.height*0.18); show_restart_button() }
    else { p.text("Perdeu...", p.width/2, p.height*0.18); show_restart_button() }

    p.textSize(14)
    p.textAlign(p.LEFT, p.TOP)
    p.fill(0)
    const total = win_count + loss_count
    const ratio = total > 0 ? Math.round((win_count/total)*100) : 0
    p.text(`Vitórias (agg): ${win_count}`, 12, p.height - 110)
    p.text(`Derrotas (agg): ${loss_count}`, 12, p.height - 92)
    p.text(`Percentagem (agg): ${ratio}%`, 12, p.height - 74)

    // detailed strategy stats (troca vs não troca)
    p.text(`Troca      - jogos: ${switch_count} | vitórias: ${switch_wins} | derrotas: ${switch_losses}`, 12, p.height - 52)
    p.text(`Não troca  - jogos: ${stay_count} | vitórias: ${stay_wins} | derrotas: ${stay_losses}`, 12, p.height - 34)
  }

  p.mousePressed = function(){
    if (game_state === 'choosing'){
      for (let d of doors){
        if (d.is_clicked(p.mouseX, p.mouseY)){
          choose_door(d.number)
          selected_door = d.number
          game_state = 'revealed'
          break
        }
      }
    } else if (game_state === 'revealed'){
      // player clicks to open remaining closed door
      for (let d of doors){
        if (d.is_clicked(p.mouseX, p.mouseY) && !d.opened){
          d.open()
          // determine whether player switched (clicked different door than initial)
          const switched = d.number !== selected_door
          if (switched) {
            switch_count++
            if (d.get_prize()) { switch_wins++; win_count++; game_state = 'won' } else { switch_losses++; loss_count++; game_state = 'lost' }
          } else {
            stay_count++
            if (d.get_prize()) { stay_wins++; win_count++; game_state = 'won' } else { stay_losses++; loss_count++; game_state = 'lost' }
          }
          break
        }
      }
    } else {
      // restart button
      if (p.mouseX >= restart_button_position.x && p.mouseX <= restart_button_position.x + restart_button_width && p.mouseY >= restart_button_position.y && p.mouseY <= restart_button_position.y + restart_button_height){
        start()
      }
    }
  }

  p.updateParameter = function(name, value){
    if (name === 'number_of_doors'){
      number_of_doors = Math.max(3, Math.min(10, Number(value) || 3))
      start()
    } else if (name === 'number_of_iterations'){
      number_of_iterations = Number(value) || 0
    } else if (name === 'start'){
      if (number_of_iterations > 0){
        // run iterations synchronously in small batches to avoid freezing
        const batch = 200
        let remaining = number_of_iterations
        function runBatch(){
          const iter = Math.min(batch, remaining)
          for (let i=0;i<iter;i++) autoIteration(true)
          remaining -= iter
          if (remaining > 0) setTimeout(runBatch, 10)
          else start()
        }
        runBatch()
      } else {
        // single start/reset
        start()
      }
    } else if (name === 'reset'){
      win_count = 0
      loss_count = 0
      switch_count = 0
      switch_wins = 0
      switch_losses = 0
      stay_count = 0
      stay_wins = 0
      stay_losses = 0
      start()
    }
  }

  p.windowResized = function(){
    const container = p._userNode || document.querySelector('.p5-container') || null
    const w = container && container.clientWidth ? container.clientWidth : p.windowWidth
    const h = container && container.clientHeight ? container.clientHeight : Math.floor(p.windowHeight * 0.6)
    p.resizeCanvas(w, h)
    // keep canvas responsive visually
    if (p.canvas && p.canvas.style) {
      p.canvas.style.width = '100%'
      p.canvas.style.height = 'auto'
    }
    // adjust parent height
    try { requestAnimationFrame(() => {
      if (p.canvas && p.canvas.getBoundingClientRect && container && container.style) {
        const rect = p.canvas.getBoundingClientRect()
        container.style.height = Math.ceil(rect.height) + 'px'
        container.style.minHeight = Math.ceil(rect.height) + 'px'
      }
    }) } catch (e) {}
    start()
  }
}