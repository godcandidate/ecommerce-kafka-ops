import { Kafka } from "kafkajs";

const kafka = new Kafka({
  clientId: "email-service",
  brokers: [process.env.KAFKA_BROKER || "localhost:9094"],
});

const producer = kafka.producer();
const consumer = kafka.consumer({ groupId: "email-service" });

const run = async () => {
  try {
    await producer.connect();
    await consumer.connect();
    
    await new Promise(resolve => setTimeout(resolve, 5000));
    
    await consumer.subscribe({
      topics: ["order-successful"],
      fromBeginning: true,
    });

    console.log('Email service: Subscribed to order-successful topic');

    await consumer.run({
      eachMessage: async ({ topic, partition, message }) => {
        const value = message.value.toString();
        const { userId, orderId } = JSON.parse(value);

        // TODO: Send email to the user
        const dummyEmailId = "091584203985";
        console.log(`Email consumer: Email sent to user id ${userId}`);

        await producer.send({
          topic: "email-successful",
          messages: [
            { value: JSON.stringify({ userId, emailId: dummyEmailId }) },
          ],
        });
      },
    });
  } catch (err) {
    console.log('Email service error:', err.message);
    setTimeout(run, 5000);
  }
};

run();
