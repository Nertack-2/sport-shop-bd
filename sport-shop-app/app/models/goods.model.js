module.exports = (sequelize, Sequelize) => {
  const Goods = sequelize.define("goods", {
    article: {
      type: Sequelize.STRING(40),
      allowNull: false,
      unique: true
    },
    name: {
      type: Sequelize.STRING(50),
      allowNull: false
    },
    description: {
      type: Sequelize.STRING(256)
    },
    sportType: {
      type: Sequelize.STRING(50)
    },
    size: {
      type: Sequelize.STRING(20)
    },
    certificate: {
      type: Sequelize.STRING(40)
    },
    goodsGroup: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    brandId: {
      type: Sequelize.INTEGER,
      allowNull: false
    }
  });

  return Goods;
};
