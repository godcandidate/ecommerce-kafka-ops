import { Kafka } from "kafkajs";

const kafka = new Kafka({
  clientId: "kafka-admin",
  brokers: [process.env.KAFKA_BROKER || "localhost:9094"],
});

const admin = kafka.admin();

const run = async () => {
  try {
    console.log('Kafka Admin: Connecting...');
    await admin.connect();
    
    console.log('Kafka Admin: Creating topics...');
    await admin.createTopics({
      topics: [
        { topic: "payment-successful", numPartitions: 1, replicationFactor: 1 },
        { topic: "order-successful", numPartitions: 1, replicationFactor: 1 },
        { topic: "email-successful", numPartitions: 1, replicationFactor: 1 },
      ],
    });
    
    console.log('Kafka Admin: Topics created successfully');
    await admin.disconnect();
    process.exit(0);
  } catch (err) {
    console.log('Kafka Admin error:', err.message);
    process.exit(1);
  }
};

run();
