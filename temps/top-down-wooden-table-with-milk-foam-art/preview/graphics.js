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
      ctx.strokeStyle = "#4d3526";
      ctx.fillStyle = "#4d3526";
      ctx.lineWidth = 0.78;
      ctx.globalAlpha = 1;
      for(let index=0;index<47;index++){
        const x=22+index*10.15;
        ctx.globalAlpha=.19+random(index)*.10;
        ctx.beginPath();
        ctx.moveTo(x,0);
        ctx.bezierCurveTo(x+2.9,88,x-3.9,175,x+.9,270);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    },
  };
}
