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
      ctx.strokeStyle = "#ffc092";
      ctx.fillStyle = "#ffc092";
      ctx.lineWidth = 0.78;
      ctx.globalAlpha = 1;
      for(let index=0;index<105;index++){
        const angle=index*.381+seconds*(.7+index%6*.11);
        const r=12+random(index+3)*103;
        ctx.globalAlpha=.20+.38*random(index+311);
        ctx.fillRect(245+Math.cos(angle)*r,128+Math.sin(angle)*r,1.4+(index%3)*.58,1.7);
      }
      ctx.globalAlpha = 1;
    },
  };
}
