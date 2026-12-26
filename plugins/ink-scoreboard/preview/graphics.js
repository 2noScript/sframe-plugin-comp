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
      ctx.strokeStyle = "#4e4057";
      ctx.fillStyle = "#4e4057";
      ctx.lineWidth = 0.78;
      ctx.globalAlpha = 1;
      const strike=Math.max(0,Math.min((seconds-1.48)/2.8,1));
      for(let index=0;index<47;index++){
        const angle=index*2.39996;
        const distance=(8+random(index+120)*95)*strike;
        const x=240+Math.cos(angle)*distance,y=139+Math.sin(angle)*distance*.60;
        ctx.globalAlpha=strike*(.40+random(index+7)*.34);
        ctx.beginPath();
        ctx.arc(x,y,1.3+random(index)*2.3,0,Math.PI*2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    },
  };
}
