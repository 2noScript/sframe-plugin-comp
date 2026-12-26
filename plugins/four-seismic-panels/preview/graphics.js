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
      ctx.strokeStyle = "#ca7986";
      ctx.fillStyle = "#ca7986";
      ctx.lineWidth = 0.78;
      ctx.globalAlpha = 1;
      for(let index=0;index<73;index++){
        const wave=Math.abs(Math.sin(index*.81+seconds*2.9)*Math.cos(index*.075+seconds*.89));
        ctx.globalAlpha=.18+.25*wave;
        const h=3+wave*35;
        ctx.fillRect(20+index*6.0,215-h,3.3,h);
      }
      ctx.globalAlpha = 1;
    },
  };
}
