const { DataTypes } = require('sequelize');

module.exports = (sequelize, Sequelize) => {
  const PricelistGoods = sequelize.define("pricelistgoods", {
    price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      validate: { min: 0.01 }
    },
    priceList: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    goods: {
      type: Sequelize.INTEGER,
      allowNull: false
    }
  }, {
    indexes: [
      { unique: true, fields: ["price_list", "goods"] }
    ]
  });

  return PricelistGoods;
};
