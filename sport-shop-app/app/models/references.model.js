module.exports = (db) => {

  // GoodsGroup references (иерархия категорий: R1)
  db.goodsGroup.belongsTo(db.goodsGroup, { foreignKey: 'baseGoodsGroup' });

  // Goods references (R2 — категория, R3 — бренд)
  db.goods.belongsTo(db.goodsGroup, { foreignKey: 'goodsGroup' });
  db.goods.belongsTo(db.brand, { foreignKey: 'brandId' });

  // pricelistgoods (R6 — прайс-лист, R4 — товар)
  db.pricelistGoods.belongsTo(db.pricelist, { foreignKey: 'priceList' });
  db.pricelistGoods.belongsTo(db.goods, { foreignKey: 'goods' });

  // purchase (R7 — прайс-лист)
  db.purchase.belongsTo(db.pricelist, { foreignKey: 'priceList' });

  // purchasegoods (R8 — продажа, R5 — товар)
  db.purchaseGoods.belongsTo(db.purchase, { foreignKey: 'purchaseId' });
  db.purchaseGoods.belongsTo(db.goods, { foreignKey: 'goods' });
};
