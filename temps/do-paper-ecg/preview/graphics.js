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
      ctx.strokeStyle = "#b47d88";
      ctx.fillStyle = "#b47d88";
      ctx.lineWidth = 0.78;
      ctx.globalAlpha = 1;
      for (let index=0;index<510;index++) {
        const x=random(index+1)*480,y=random(index+601)*270;
        ctx.globalAlpha=.045+random(index+1700)*.165;
        ctx.beginPath();
        ctx.moveTo(x,y);
        ctx.quadraticCurveTo(x+3,y-1.4,x+1+random(index+302)*6,y+1.2);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    },
  };
}
