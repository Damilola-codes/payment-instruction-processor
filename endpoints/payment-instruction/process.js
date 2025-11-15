const { createHandler } = require('@app-core/server');
const parseInstruction = require('@app/services/payment-processor/parse-instruction');

module.exports = createHandler({
  method: 'post',
  path: '/payment-instructions',
  middlewares: [],

  async handler(rc, helpers) {
    const payload = rc.body;
    const data = await parseInstruction(payload);

    return {
      status: helpers.http_statuses.HTTP_200_OK,
      message: 'Instruction processed successfully',
      data,
    };
  },
});
