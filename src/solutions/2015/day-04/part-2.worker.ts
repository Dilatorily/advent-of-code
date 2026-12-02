import crypto from 'node:crypto';
import { workerData } from 'node:worker_threads';

interface WorkerData {
  indexes: Int32Array;
  key: string;
  worker: number;
  workers: number;
}

const { indexes, key, worker, workers } = workerData as WorkerData;

let index = worker + 1;
while (indexes.every((found) => found === 0 || index < found)) {
  if (crypto.hash('md5', `${key}${index}`).startsWith('000000')) {
    break;
  }

  index += workers;
}

Atomics.store(indexes, worker, index);
Atomics.notify(indexes, worker);
