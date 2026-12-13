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
      ctx.strokeStyle = "#d9acd1";
      ctx.fillStyle = "#d9acd1";
      ctx.lineWidth = 0.78;
      ctx.globalAlpha = 1;
      for (let index=0;index<112;index++) {
        const radius=(6+random(index)*150)*(1+.22*seconds);
        const angle=index*2.399963+.20*seconds;
        ctx.globalAlpha=.10+.68*Math.abs(Math.sin(index+seconds*2.1));
        ctx.fillRect(260+radius*Math.cos(angle),144+radius*.62*Math.sin(angle),1+index%3,1);
      }
      ctx.globalAlpha = 1;
    },
  };
}
