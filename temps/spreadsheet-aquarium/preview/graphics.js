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
      ctx.strokeStyle = "#bde4cb";
      ctx.fillStyle = "#bde4cb";
      ctx.lineWidth = 0.78;
      ctx.globalAlpha = 1;
      for(let index=0;index<88;index++){
        const x=27+random(index+44)*430;
        const y=245-((random(index+200)*223+seconds*(16+index%9))%220);
        ctx.globalAlpha=.24+.29*random(index);
        ctx.beginPath();ctx.arc(x,y,1.2+random(index+323)*3.2,0,Math.PI*2);ctx.stroke();
      }
      ctx.globalAlpha = 1;
    },
  };
}
