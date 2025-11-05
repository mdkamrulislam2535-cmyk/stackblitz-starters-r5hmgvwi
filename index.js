const tf = require('@tensorflow/tfjs-node');

async function run() {
  const data = tf.tensor([1, 2, 3, 4]);
  const result = data.mul(2);
  result.print();
}

run();
