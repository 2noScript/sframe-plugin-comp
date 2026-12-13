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
      ctx.strokeStyle = "#664e77";
      ctx.fillStyle = "#664e77";
      ctx.lineWidth = 0.78;
      ctx.globalAlpha = 1;
      for(let index=0;index<290;index++){
        const x=random(index+302)*480,y=random(index+816)*270;
        ctx.globalAlpha=.09+.20*random(index);
        ctx.beginPath();ctx.moveTo(x,y);
        ctx.lineTo(x+3+random(index+560)*11,y-2.1+Math.sin(seconds*8.0+index)*1.25);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    },
  };
}
