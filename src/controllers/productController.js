import Product from '../models/product.js';

const productFields = ['name', 'description', 'price', 'stock'];

const pickProductPayload = (body) =>
  productFields.reduce((payload, field) => {
    if (body[field] !== undefined) {
      payload[field] = body[field];
    }

    return payload;
  }, {});

const wantsJson = (req) =>
  req.originalUrl.startsWith('/api/') || req.accepts(['html', 'json']) === 'json';

const handleError = (res, error, status = 400) => {
  res.status(status).json({
    message: error.message || 'Something went wrong',
  });
};

export const renderIndex = async (req, res, next) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.render('products/index', { products });
  } catch (error) {
    next(error);
  }
};

export const renderNew = (req, res) => {
  res.render('products/new', {
    product: {},
    action: '/products',
    method: 'POST',
  });
};

export const renderEdit = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).render('errors/404');
    }

    return res.render('products/edit', {
      product,
      action: `/products/${product.id}?_method=PUT`,
      method: 'POST',
    });
  } catch (error) {
    return next(error);
  }
};

export const listProducts = async (req, res) => {
  const products = await Product.find().sort({ createdAt: -1 });
  res.json(products);
};

export const getProduct = async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }

  return res.json(product);
};

export const createProduct = async (req, res, next) => {
  try {
    const product = await Product.create(pickProductPayload(req.body));

    if (wantsJson(req)) {
      return res.status(201).json(product);
    }

    return res.redirect('/products');
  } catch (error) {
    if (wantsJson(req)) {
      return handleError(res, error);
    }

    return next(error);
  }
};

export const replaceProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return wantsJson(req)
        ? res.status(404).json({ message: 'Product not found' })
        : res.status(404).render('errors/404');
    }

    product.set(pickProductPayload(req.body));
    await product.save();

    if (wantsJson(req)) {
      return res.json(product);
    }

    return res.redirect('/products');
  } catch (error) {
    if (wantsJson(req)) {
      return handleError(res, error);
    }

    return next(error);
  }
};

export const patchProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    product.set(pickProductPayload(req.body));
    await product.save();
    return res.json(product);
  } catch (error) {
    return handleError(res, error);
  }
};

export const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return wantsJson(req)
        ? res.status(404).json({ message: 'Product not found' })
        : res.status(404).render('errors/404');
    }

    await product.deleteOne();

    if (wantsJson(req)) {
      return res.status(204).send();
    }

    return res.redirect('/products');
  } catch (error) {
    if (wantsJson(req)) {
      return handleError(res, error);
    }

    return next(error);
  }
};
