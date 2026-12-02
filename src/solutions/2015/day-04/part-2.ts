import { Worker } from 'node:worker_threads';

export const solution = (lines: string[]) => {
  const key = lines[0];
  const workers = 4;
  const indexes = new Int32Array(new SharedArrayBuffer(workers * 4));

  for (let worker = 0; worker < workers; worker += 1) {
    new Worker(new URL('./part-2.worker.ts', import.meta.url), {
      workerData: { indexes, key, worker, workers },
    });
  }

  for (let worker = 0; worker < workers; worker += 1) {
    Atomics.wait(indexes, worker, 0);
  }

  return Math.min(...indexes);
};
