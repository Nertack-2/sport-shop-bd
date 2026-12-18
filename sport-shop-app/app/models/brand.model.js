module.exports = (sequelize, Sequelize) => {
  const Brand = sequelize.define("brand", {
    name: {
      type: Sequelize.STRING(50),
      allowNull: false,
      unique: true
    },
    country: {
      type: Sequelize.STRING(50)
    },
    site: {
      type: Sequelize.STRING(100)
    }
  });

  return Brand;
};
