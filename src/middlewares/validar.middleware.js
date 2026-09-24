export const validarRequest = (schema) => async (req, res, next) => {
  try {
    const dataValida = await schema.parse({
      body: req.body,
      params: req.params,
      query: req.query
    });

    if (dataValida.body) req.body = dataValida.body;
    if (dataValida.params) req.params = dataValida.params;
    if (dataValida.query) req.queryValida = dataValida.query;

    next();
  } catch (error) {
    next(error);
  }
};
