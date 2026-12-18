require("dotenv").config();

const express = require("express");
const cors = require("cors");
const swaggerUi = require("swagger-ui-express");
const swaggerJsDoc = require("swagger-jsdoc");

const app = express();

var corsOptions = {
  origin: "*"
};

app.use(cors(corsOptions));

// parse requests of content-type - application/json
app.use(express.json());

// parse requests of content-type - application/x-www-form-urlencoded
app.use(express.urlencoded({ extended: true }));

// port inside the container and port for the browser
const PORT = process.env.NODE_DOCKER_PORT || 8080;
const PUBLIC_PORT = process.env.NODE_LOCAL_PORT || PORT;

// Swagger setup
const swaggerOptions = {
  swaggerDefinition: {
    openapi: '3.0.0',
    info: {
      title: 'Sport-Shop API',
      version: '1.0.0',
      description: 'REST API магазина спортивных товаров',
    },
    servers: [
      {
        url: `http://localhost:${PUBLIC_PORT}`,
      },
    ],
    tags: [
      { name: 'GoodsGroups', description: 'Категории товаров' },
      { name: 'Brands', description: 'Бренды' },
      { name: 'Goods', description: 'Товары' },
      { name: 'Pricelists', description: 'Списки цен' },
      { name: 'PricelistGoods', description: 'Товары в списках цен' },
      { name: 'Purchases', description: 'Продажи (чеки)' },
      { name: 'PurchaseGoods', description: 'Товары в продаже (позиции чека)' },
    ],
  },
  apis: ['./app/routes/*.routes.js'], // files containing annotations
};

const swaggerDocs = swaggerJsDoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs));

const db = require("./app/models");
db.sequelize.sync()          // { force: true } — только для разового пересоздания схемы
  .then(() => {
    console.log("Synced db.");
  })
  .catch((err) => {
    console.log("Failed to sync db: " + err.message);
  });

// simple route
app.get("/", (req, res) => {
  res.json({ message: "Welcome to sport-shop-app application." });
});

// routes
require("./app/routes/goodsgroup.routes")(app);
require("./app/routes/brand.routes")(app);
require("./app/routes/goods.routes")(app);
require("./app/routes/pricelist.routes")(app);
require("./app/routes/pricelistgoods.routes")(app);
require("./app/routes/purchase.routes")(app);
require("./app/routes/purchasegoods.routes")(app);

// set port, listen for requests
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}.`);
  console.log(`Swagger UI: http://localhost:${PUBLIC_PORT}/api-docs`);
});
