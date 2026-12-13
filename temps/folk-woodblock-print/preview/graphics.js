export function mountCanvas(canvas) {
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D is required for this Comp's painted layer");

  const random = index => {
    const wave = Math.sin(index * 259.831 + 19.35) * 56168.31;
    return wave - Math.floor(wave);
  };

  return {
    render(seconds) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.strokeStyle = "#f7e3b8";
      ctx.fillStyle = "#f7e3b8";
      ctx.lineWidth = 0.78;
      ctx.globalAlpha = 1;
      for(let index=0;index<140;index++){
        const x=random(index+12)*480,y=137+random(index+155)*124;
        ctx.globalAlpha=.07+.31*random(index+800);
        ctx.beginPath();
        ctx.moveTo(x+10*Math.sin(seconds+index),y);
        ctx.quadraticCurveTo(x+9+Math.sin(index),y-1.59,x+8+random(index)*14,y+.8);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    },
  };
}
