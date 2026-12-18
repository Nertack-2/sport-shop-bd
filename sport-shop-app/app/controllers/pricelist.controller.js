const db = require("../models");
const Pricelist = db.pricelist;
const Op = db.Sequelize.Op;

// Create and Save a new Pricelist
exports.create = (req, res) => {
  // Validate request
  if (req.body.category === undefined || req.body.category === null || req.body.category === "") {
    res.status(400).send({
      message: "Поле category не может быть пустым!"
    });
    return;
  }

  // Create a Pricelist
  const pricelistItem = {
    category: req.body.category,
    date: req.body.date
  };

  // Save Pricelist in the database
  Pricelist.create(pricelistItem)
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while creating the Pricelist."
      });
    });
};

// Retrieve all Pricelist from the database.
exports.findAll = (req, res) => {
  const category = req.query.category;
  var condition = category ? { category: { [Op.iLike]: `%${category}%` } } : null;

  Pricelist.findAll({ where: condition })
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while retrieving Pricelist."
      });
    });
};

// Find a single Pricelist with an id
exports.findOne = (req, res) => {
  const id = req.params.id;

  Pricelist.findByPk(id)
    .then(data => {
      if (data) {
        res.send(data);
      } else {
        res.status(404).send({
          message: `Cannot find Pricelist with id=${id}.`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Error retrieving Pricelist with id=" + id
      });
    });
};

// Update a Pricelist by the id in the request
exports.update = (req, res) => {
  const id = req.params.id;

  Pricelist.update(req.body, {
    where: { id: id }
  })
    .then(num => {
      if (num == 1) {
        res.send({
          message: "Pricelist was updated successfully."
        });
      } else {
        res.send({
          message: `Cannot update Pricelist with id=${id}. Maybe Pricelist was not found or req.body is empty!`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Error updating Pricelist with id=" + id
      });
    });
};

// Delete a Pricelist with the specified id in the request
exports.delete = (req, res) => {
  const id = req.params.id;

  Pricelist.destroy({
    where: { id: id }
  })
    .then(num => {
      if (num == 1) {
        res.send({
          message: "Pricelist was deleted successfully!"
        });
      } else {
        res.send({
          message: `Cannot delete Pricelist with id=${id}. Maybe Pricelist was not found!`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Could not delete Pricelist with id=" + id
      });
    });
};

// Delete all Pricelist from the database.
exports.deleteAll = (req, res) => {
  Pricelist.destroy({
    where: {},
    truncate: false
  })
    .then(nums => {
      res.send({ message: `${nums} Pricelist were deleted successfully!` });
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while removing all Pricelist."
      });
    });
};
