module.exports = (sequelize, Sequelize) => {
  const GoodsGroup = sequelize.define("goodsgroup", {
    name: {
      type: Sequelize.STRING(50),
      allowNull: false,
      unique: true
    },
    description: {
      type: Sequelize.STRING(256)
    },
    baseGoodsGroup: {
      type: Sequelize.INTEGER
    }
  });

  GoodsGroup.belongsTo(GoodsGroup, { foreignKey: 'baseGoodsGroup' });

  return GoodsGroup;
};
