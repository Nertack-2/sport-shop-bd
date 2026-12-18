const { DataTypes } = require('sequelize');

module.exports = (sequelize, Sequelize) => {
  const Purchase = sequelize.define("purchase", {
    purchaseDate: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },
    invoiceDate: {            // время выписки чека
      type: DataTypes.DATE,
      allowNull: false
    },
    paymentDate: {            // время оплаты
      type: DataTypes.DATE
    },
    receiptDate: {            // время получения товара
      type: DataTypes.DATE
    },
    priceList: {
      type: Sequelize.INTEGER,
      allowNull: false
    }
  }, {
    validate: {
      // явные ограничения целостности из ЛР7
      paymentAfterInvoice() {
        if (this.paymentDate && new Date(this.paymentDate) <= new Date(this.invoiceDate)) {
          throw new Error("Время оплаты должно быть больше времени выписки");
        }
        if (this.paymentDate &&
            new Date(this.paymentDate) - new Date(this.invoiceDate) > 60 * 60 * 1000) {
          throw new Error("Оплата должна быть не позднее 1 часа после выписки");
        }
      },
      receiptAfterPayment() {
        if (this.receiptDate && (!this.paymentDate ||
            new Date(this.receiptDate) <= new Date(this.paymentDate))) {
          throw new Error("Время получения должно быть больше времени оплаты");
        }
      }
    }
  });

  return Purchase;
};
