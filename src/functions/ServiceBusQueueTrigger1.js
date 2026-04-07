const { app, output } = require('@azure/functions');

const serviceBusOutput = output.serviceBusQueue({
    queueName: 'denimpracticeservicebusqueue2',
    connection: 'DenimPracticeServiceBus1_SERVICEBUS',
});

app.serviceBusQueue('serviceBusQueueTrigger1', {
    connection: 'DenimPracticeServiceBus1_SERVICEBUS',
    queueName: 'denimpracticeservicebusqueue1',
    return: serviceBusOutput,
    handler: (message, context) => {
        context.log('Service bus queue function processed message:', message);
        context.log('EnqueuedTimeUtc =', context.triggerMetadata.enqueuedTimeUtc);
        context.log('DeliveryCount =', context.triggerMetadata.deliveryCount);
        context.log('MessageId =', context.triggerMetadata.messageId);

        return `Processed message: ${message}`;
    },
});