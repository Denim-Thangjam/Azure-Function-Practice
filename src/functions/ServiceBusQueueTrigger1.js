const { app, output } = require('@azure/functions');

const serviceBusOutput = output.serviceBusQueue({
    queueName: 'denimpracticeservicebusqueue2',
    connection: 'DenimPracticeServiceBus1_SERVICEBUS',
});

app.serviceBusQueue('serviceBusQueueTrigger1', {
    connection: 'DenimPracticeServiceBus1_SERVICEBUS',
    queueName: 'denimpracticeservicebusqueue1',
    return: serviceBusOutput,
    handler: async (message, context) => {
        context.log('Service bus queue function processed message:', message);
        context.log('EnqueuedTimeUtc =', context.triggerMetadata.enqueuedTimeUtc);
        context.log('DeliveryCount =', context.triggerMetadata.deliveryCount);
        context.log('MessageId =', context.triggerMetadata.messageId);

        context.log('Raw message:', message);

        let parsedMessage;

        try {
            // If message is string → parse it
            parsedMessage = typeof message === 'string'
                ? JSON.parse(message)
                : message;

            context.log('Parsed message:', parsedMessage);

            // Access properties
            const name = parsedMessage.name;
            const gender = parsedMessage.gender;

            context.log(`Name: ${name}, Gender: ${gender}`);

            // Send modified message to Queue 2
            return JSON.stringify({
                name,
                gender,
                status: 'processed'
            });

        } catch (error) {
            context.log('Error parsing message:', error);
            throw error; // important for retry/dead-letter
        }
    },
});