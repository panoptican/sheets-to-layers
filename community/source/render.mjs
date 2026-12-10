import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdtemp, rename, rm } from 'node:fs/promises';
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
  if (!process.argv.includes('--video')) {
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
  }

  if (!process.argv.includes('--stills')) {
    await page.goto(new URL('walkthrough.html', import.meta.url).href);
    await page.waitForFunction(() => typeof window.frame === 'function');
    const seconds = await page.evaluate(() => window.duration);
    const fps = 30;
    // Replace the upload-ready file only after the entire encode succeeds.
    const scratch = await mkdtemp(path.join(output, '.walkthrough-'));
    const temporary = path.join(scratch, '05-walkthrough.mp4');
    const encoder = spawn('ffmpeg', [
      '-hide_banner', '-loglevel', 'error', '-y', '-f', 'image2pipe', '-framerate', String(fps),
      '-i', 'pipe:0', '-an', '-c:v', 'libx264', '-crf', '17', '-preset', 'medium',
      '-vf', 'scale=out_color_matrix=bt709,format=yuv420p',
      '-colorspace', 'bt709', '-color_trc', 'bt709', '-color_primaries', 'bt709',
      '-movflags', '+faststart', temporary,
    ], { stdio: ['pipe', 'ignore', 'inherit'] });
    const completed = once(encoder, 'close');
    try {
      let frame;
      for (let index = 0; index < fps * seconds; index++) {
        const changed = await page.evaluate(time => window.frame(time), index / fps);
        if (changed || !frame) frame = await page.screenshot({ type: 'png' });
        if (!encoder.stdin.write(frame)) await once(encoder.stdin, 'drain');
      }
      encoder.stdin.end();
      const [status] = await completed;
      if (status !== 0) throw new Error('FFmpeg exited with status ' + status);
      await rename(temporary, path.join(output, '05-walkthrough.mp4'));
    } finally {
      if (encoder.exitCode === null) encoder.kill();
      await rm(scratch, { recursive: true, force: true });
    }
  }
} finally {
  await browser.close();
}
