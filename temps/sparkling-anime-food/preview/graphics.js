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
      ctx.strokeStyle = "#fff6bc";
      ctx.fillStyle = "#fff6bc";
      ctx.lineWidth = 0.78;
      ctx.globalAlpha = 1;
      for(let plume=0;plume<8;plume++){
        const p=(seconds*.71+plume*.16)%1;
        const x=192+plume*19+Math.sin(seconds+plume)*7;
        ctx.globalAlpha=Math.sin(p*Math.PI)*.33;
        ctx.beginPath();
        ctx.moveTo(x,159-80*p);
        ctx.bezierCurveTo(x-25,132-80*p,x+17,120-80*p,x+3,102-80*p);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    },
  };
}
