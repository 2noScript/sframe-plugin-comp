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
      ctx.strokeStyle = "#f4ada7";
      ctx.fillStyle = "#f4ada7";
      ctx.lineWidth = 0.78;
      ctx.globalAlpha = 1;
      for(let line=0;line<9;line++){
        ctx.globalAlpha=.11+.31*Math.abs(Math.sin(seconds+line));
        ctx.beginPath();
        for(let point=0;point<51;point++){
          const f=point/50, angle=f*6.28+line*.18+seconds*.71;
          const x=242+148*Math.cos(angle),y=133+74*Math.sin(angle*1.23);
          if(point===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
        }
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    },
  };
}
