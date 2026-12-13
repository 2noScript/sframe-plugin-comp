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
      ctx.strokeStyle = "#f1c0ae";
      ctx.fillStyle = "#f1c0ae";
      ctx.lineWidth = 0.78;
      ctx.globalAlpha = 1;
      for(let index=0;index<44;index++){
        const x=(random(index+881)*480+38*seconds)%480;
        const y=random(index+582)*248;
        ctx.globalAlpha=.08+random(index)*.33;
        ctx.beginPath();
        ctx.moveTo(x,y);
        ctx.quadraticCurveTo(x+18,y-8,x+23+30*random(index+3),y-8.4);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    },
  };
}
