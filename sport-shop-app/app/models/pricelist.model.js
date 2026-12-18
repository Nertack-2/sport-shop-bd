const { DataTypes } = require('sequelize');

module.exports = (sequelize, Sequelize) => {
  const Pricelist = sequelize.define("pricelist", {
    category: {
      type: Sequelize.STRING(50),
      allowNull: false
    },
    date: {
      type: DataTypes.DATEONLY,
      allowNull: false
    }
  });

  return Pricelist;
};
