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
      ctx.strokeStyle = "#ffcd98";
      ctx.fillStyle = "#ffcd98";
      ctx.lineWidth = 0.78;
      ctx.globalAlpha = 1;
      for(let index=0;index<45;index++){
        const phase=(seconds*(.12+random(index)*.36)+index*.124)%1;
        const x=82+(random(index+73)-.5)*(96+74*phase)+15*Math.sin(seconds*1.4+index);
        const y=230-198*phase;
        ctx.globalAlpha=Math.sin(Math.PI*phase)*.65;
        ctx.fillRect(x,y,1.4+index%3,.8+index%2);
      }
      ctx.globalAlpha = 1;
    },
  };
}
