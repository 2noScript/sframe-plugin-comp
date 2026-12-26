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
      ctx.strokeStyle = "#ead4a9";
      ctx.fillStyle = "#ead4a9";
      ctx.lineWidth = 0.78;
      ctx.globalAlpha = 1;
      for(let index=0;index<340;index++){
        const x=random(index+32)*480,y=random(index+679)*270;
        const width=2.4+random(index)*3;
        ctx.globalAlpha=.06+random(index+1170)*.22;
        ctx.beginPath();
        ctx.moveTo(x,y);
        ctx.lineTo(x+width*.43,y+2.1);
        ctx.lineTo(x+width,y-.43);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    },
  };
}
