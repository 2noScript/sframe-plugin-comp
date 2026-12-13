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
      ctx.strokeStyle = "#edac68";
      ctx.fillStyle = "#edac68";
      ctx.lineWidth = 0.78;
      ctx.globalAlpha = 1;
      const frame=Math.floor(seconds*12);
      for(let index=0;index<110;index++){
        const x=random(index+frame*305)*480,y=random(index*3+frame+8)*270;
        ctx.globalAlpha=.11+random(index+62)*.22;
        ctx.fillRect(x,y,.70+index%3*.53,.7);
      }
      ctx.globalAlpha=.23;
      ctx.fillRect(random(frame+17)*480,13,.7,239);
      ctx.globalAlpha = 1;
    },
  };
}
