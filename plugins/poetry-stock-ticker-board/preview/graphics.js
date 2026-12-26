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
      ctx.strokeStyle = "#c0d4a4";
      ctx.fillStyle = "#c0d4a4";
      ctx.lineWidth = 0.78;
      ctx.globalAlpha = 1;
      for(let index=0;index<94;index++){
        const x=random(index+450)*480;
        const y=(random(index+651)*270+seconds*(5+index%6))%270;
        ctx.globalAlpha=.025+Math.abs(Math.sin(seconds*3+index*.9))*.17;
        ctx.fillRect(x,y,2+random(index)*23,1.2);
      }
      ctx.globalAlpha = 1;
    },
  };
}
