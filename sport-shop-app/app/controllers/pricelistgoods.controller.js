const db = require("../models");
const PricelistGoods = db.pricelistGoods;
const Op = db.Sequelize.Op;

// Create and Save a new PricelistGoods
exports.create = (req, res) => {
  // Validate request
  if (req.body.price === undefined || req.body.price === null || req.body.price === "") {
    res.status(400).send({
      message: "Поле price не может быть пустым!"
    });
    return;
  }

  // Create a PricelistGoods
  const pricelistGoodsItem = {
    price: req.body.price,
    priceList: req.body.priceList,
    goods: req.body.goods
  };

  // Save PricelistGoods in the database
  PricelistGoods.create(pricelistGoodsItem)
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while creating the PricelistGoods."
      });
    });
};

// Retrieve all PricelistGoods from the database.
exports.findAll = (req, res) => {
  var condition = null;

  PricelistGoods.findAll({ where: condition })
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while retrieving PricelistGoods."
      });
    });
};

// Find a single PricelistGoods with an id
exports.findOne = (req, res) => {
  const id = req.params.id;

  PricelistGoods.findByPk(id)
    .then(data => {
      if (data) {
        res.send(data);
      } else {
        res.status(404).send({
          message: `Cannot find PricelistGoods with id=${id}.`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Error retrieving PricelistGoods with id=" + id
      });
    });
};

// Update a PricelistGoods by the id in the request
exports.update = (req, res) => {
  const id = req.params.id;

  PricelistGoods.update(req.body, {
    where: { id: id }
  })
    .then(num => {
      if (num == 1) {
        res.send({
          message: "PricelistGoods was updated successfully."
        });
      } else {
        res.send({
          message: `Cannot update PricelistGoods with id=${id}. Maybe PricelistGoods was not found or req.body is empty!`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Error updating PricelistGoods with id=" + id
      });
    });
};

// Delete a PricelistGoods with the specified id in the request
exports.delete = (req, res) => {
  const id = req.params.id;

  PricelistGoods.destroy({
    where: { id: id }
  })
    .then(num => {
      if (num == 1) {
        res.send({
          message: "PricelistGoods was deleted successfully!"
        });
      } else {
        res.send({
          message: `Cannot delete PricelistGoods with id=${id}. Maybe PricelistGoods was not found!`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Could not delete PricelistGoods with id=" + id
      });
    });
};

// Delete all PricelistGoods from the database.
exports.deleteAll = (req, res) => {
  PricelistGoods.destroy({
    where: {},
    truncate: false
  })
    .then(nums => {
      res.send({ message: `${nums} PricelistGoods were deleted successfully!` });
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while removing all PricelistGoods."
      });
    });
};
