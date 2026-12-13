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
      ctx.strokeStyle = "#f4cc86";
      ctx.fillStyle = "#f4cc86";
      ctx.lineWidth = 0.78;
      ctx.globalAlpha = 1;
      for(let index=0;index<44;index++){
        const x=random(index+4)*480,y=38+random(index+580)*191;
        const r=1+index%4;
        const strength=Math.pow(Math.max(0,Math.sin(index*.91+seconds*3.1)),12);
        ctx.globalAlpha=strength*.62;
        ctx.beginPath();
        ctx.moveTo(x-r,y);ctx.lineTo(x+r,y);
        ctx.moveTo(x,y-r);ctx.lineTo(x,y+r);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    },
  };
}
