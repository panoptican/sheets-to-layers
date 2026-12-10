import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const output = fileURLToPath(new URL('../', import.meta.url));
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH || undefined,
});
try {
  const page = await browser.newPage({
    viewport: { width: 960, height: 540 },
    deviceScaleFactor: 2,
  });
  await page.goto(new URL('artwork.html', import.meta.url).href);
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].map(image => image.decode()));
  });
  const slides = [
    ['intro', '02-cell-to-scorecard.png'],
    ['bind', '03-bind-in-preview.png'],
    ['full', '04-batting-table.png'],
  ];
  for (const [scene, file] of slides) {
    await page.evaluate(id => window.still(id), scene);
    await page.screenshot({ path: path.join(output, file) });
  }
  if (!process.argv.includes('--stills')) {
    const fps = 30;
    const seconds = 22;
    const encoder = spawn('ffmpeg', [
      '-hide_banner','-loglevel','error','-y','-f','image2pipe','-framerate',String(fps),
      '-i','pipe:0','-an','-c:v','libx264','-crf','17','-preset','medium',
      '-vf','scale=out_color_matrix=bt709,format=yuv420p',
      '-colorspace','bt709','-color_trc','bt709','-color_primaries','bt709',
      '-movflags','+faststart',path.join(output,'05-walkthrough.mp4'),
    ], { stdio: ['pipe','ignore','inherit'] });
    const completed = once(encoder,'close');
    // Held scenes reuse their exact frame. Pointer motion and reveals are sampled at 30 fps.
    const holds = [[1.8,4.6],[4.6,5.2],[7.8,8.8],[10.75,10.8],[11.25,12.6],[13.5,14.15],[14.86,17.5],[17.5,18.5],[19.91,seconds]];
    let priorTime, priorImage;
    for (let index=0; index<fps*seconds; index++) {
      const t = index/fps;
      const hold = holds.find(([from,to]) => t>=from && t<to);
      const displayTime = hold ? hold[0] : t;
      if(displayTime!==priorTime) {
        await page.evaluate(time => window.frame(time), displayTime);
        priorImage = await page.screenshot({ type:'png' });
        priorTime = displayTime;
      }
      if(!encoder.stdin.write(priorImage)) await once(encoder.stdin,'drain');
    }
    encoder.stdin.end();
    const [status] = await completed;
    if(status!==0) throw new Error('FFmpeg exited with status '+status);
  }
} finally {
  await browser.close();
}
