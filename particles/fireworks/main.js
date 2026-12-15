import {Pane} from 'https://cdn.jsdelivr.net/npm/tweakpane@4.0.5/dist/tweakpane.min.js';

import {canvas, resizeCanvas, clear, clearAccumulate, SKIES} from "../demo/canvas.js"
import {startLoop} from "../demo/loop.js"
import {drawRing, drawLgOledFirework, drawFirework, drawLorenzAttractor, particles, drawParticle, updateParticle} from "../demo/particles.js"

import * as Camera from "../demo/camera.js"
import * as Utils from "../demo/utilities.js"

function main()
{
  let angle = 0;
  
  resizeCanvas();

  //clear(); // TEMP LORENZ TESTING
  
  window.addEventListener("resize", resizeCanvas);
  
  canvas.addEventListener("pointerdown", (event) => {
    const rect = canvas.getBoundingClientRect();

    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    
    // 2D TAPS
    //const x = (event.clientX - rect.left) * canvas.width / rect.width;
    //const y = (event.clientY - rect.top) * canvas.height / rect.height;

    const sx = (event.clientX - rect.left) * canvas.width / rect.width;
    const sy = (event.clientY - rect.top) * canvas.height / rect.height;

    // 3D TAPS
    const z = 500;
    const {wx, wy} = Camera.unproject(sx, sy, z)
    
    //drawLgOledFirework(x, y);
    //drawFirework(wx, wy, z);
    drawFirework(wx, wy, z);
  });
  
  // LOGGING
  const debug = document.getElementById("debug");

  // TWEAK PANE 
  const pane = new Pane({container: document.getElementById("controls")});
  pane.addBinding(Camera.position, 'x',{
    view: 'slider',
    label: 'Camera X',
    min: -500,
    max: 500,
    value: Camera.position.x,
  });
  pane.addBinding(Camera.position, 'y',{
    view: 'slider',
    label: 'Camera Y',
    min: -500,
    max: 500,
    value: Camera.position.y,
  });
  pane.addBinding(Camera.position, 'z',{
    view: 'slider',
    label: 'Camera Z',
    min: -500,
    max: 500,
    value: Camera.position.z,
  });
  
  // SKY SWITCH
  const settings = {sky: 'pitch_black'};
  pane.addBinding(settings, 'sky', {
    label: 'Sky',
    options: {'Pitch black': 'pitch_black', Day: 'day', Twilight: 'twilight', Dusk: 'dusk'},
  });

  // WIPE ACCUMULATED TRAILS
  pane.addButton({title: 'Clear screen'}).on('click', () => clear());

  startLoop(function(fps, frameTime, deltaTime)
  {
    // Camera ROTATE
    //angle += deltaTime;
    //Camera.position.x = Math.cos(angle) * 100;

    //clear(); // DISABLE FOR MAGICAL FIREWORKS, ENABLE FOR LG OLED FIREWORKS 
    clearAccumulate(SKIES[settings.sky], .08); // CONTAINED MAGIC
      
    updateParticle(particles, deltaTime);
    drawParticle(particles);
      
    debug.textContent = 
    `
    FPS:${fps.toFixed(1)}
    Frametime:${frameTime.toFixed(2)}
    Delta Time:${deltaTime.toFixed(5)}
    
    SW:${canvas.width}
    SH:${canvas.height}
    `;
    //PX:${particle.x.toFixed(1)}
    //VX:${particle.vx.toFixed(1)}
  });

  //drawRing()
  //drawFirework(x, y);
}

main();