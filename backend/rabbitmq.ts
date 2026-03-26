// rabbitmq.ts
import amqp from 'amqplib';

let channel : any;

export async function connectRabbit() {
  const connection = await amqp.connect('amqp://localhost:5672');
  channel = await connection.createChannel();

  await channel.assertQueue('FILA_RELATORIO_DMC_POR_CENTROCUSTO', {
    durable: true,
  });

  console.log('RabbitMQ conectado');
}

export function getChannel() {
  if (!channel) throw new Error('RabbitMQ não conectado');
  return channel;
}