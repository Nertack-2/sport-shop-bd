const { DataTypes } = require('sequelize');

module.exports = (sequelize, Sequelize) => {
  const PurchaseGoods = sequelize.define("purchasegoods", {
    amount: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: { min: 1 }      // количество > 0
    },
    purchaseId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    goods: {
      type: Sequelize.INTEGER,
      allowNull: false
    }
  }, {
    indexes: [
      { unique: true, fields: ["purchase_id", "goods"] }
    ]
  });

  return PurchaseGoods;
};
