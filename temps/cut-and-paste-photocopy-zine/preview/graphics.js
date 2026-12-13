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
      ctx.strokeStyle = "#3c3442";
      ctx.fillStyle = "#3c3442";
      ctx.lineWidth = 0.78;
      ctx.globalAlpha = 1;
      for(let row=0;row<52;row++)for(let col=0;col<86;col++){
        const i=col+row*86,grain=random(i+27);
        if(grain<.50)continue;
        const x=3+col*5.55+(row%2)*2.55,y=3+row*5.2;
        ctx.globalAlpha=.045+grain*.075;
        ctx.fillRect(x,y,.8+grain*1.11,.9+grain*1.04);
      }
      ctx.globalAlpha = 1;
    },
  };
}
