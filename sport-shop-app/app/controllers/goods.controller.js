const db = require("../models");
const Goods = db.goods;
const Op = db.Sequelize.Op;

// Create and Save a new Goods
exports.create = (req, res) => {
  // Validate request
  if (req.body.name === undefined || req.body.name === null || req.body.name === "") {
    res.status(400).send({
      message: "Поле name не может быть пустым!"
    });
    return;
  }

  // Create a Goods
  const goodsItem = {
    article: req.body.article,
    name: req.body.name,
    description: req.body.description,
    sportType: req.body.sportType,
    size: req.body.size,
    certificate: req.body.certificate,
    goodsGroup: req.body.goodsGroup,
    brandId: req.body.brandId
  };

  // Save Goods in the database
  Goods.create(goodsItem)
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while creating the Goods."
      });
    });
};

// Retrieve all Goods from the database.
exports.findAll = (req, res) => {
  const name = req.query.name;
  var condition = name ? { name: { [Op.iLike]: `%${name}%` } } : null;

  Goods.findAll({ where: condition })
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while retrieving Goods."
      });
    });
};

// Find a single Goods with an id
exports.findOne = (req, res) => {
  const id = req.params.id;

  Goods.findByPk(id)
    .then(data => {
      if (data) {
        res.send(data);
      } else {
        res.status(404).send({
          message: `Cannot find Goods with id=${id}.`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Error retrieving Goods with id=" + id
      });
    });
};

// Update a Goods by the id in the request
exports.update = (req, res) => {
  const id = req.params.id;

  Goods.update(req.body, {
    where: { id: id }
  })
    .then(num => {
      if (num == 1) {
        res.send({
          message: "Goods was updated successfully."
        });
      } else {
        res.send({
          message: `Cannot update Goods with id=${id}. Maybe Goods was not found or req.body is empty!`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Error updating Goods with id=" + id
      });
    });
};

// Delete a Goods with the specified id in the request
exports.delete = (req, res) => {
  const id = req.params.id;

  Goods.destroy({
    where: { id: id }
  })
    .then(num => {
      if (num == 1) {
        res.send({
          message: "Goods was deleted successfully!"
        });
      } else {
        res.send({
          message: `Cannot delete Goods with id=${id}. Maybe Goods was not found!`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Could not delete Goods with id=" + id
      });
    });
};

// Delete all Goods from the database.
exports.deleteAll = (req, res) => {
  Goods.destroy({
    where: {},
    truncate: false
  })
    .then(nums => {
      res.send({ message: `${nums} Goods were deleted successfully!` });
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while removing all Goods."
      });
    });
};

// ===== ЛР12: нестандартные запросы (raw query) =====
const { QueryTypes } = require('sequelize');
const GoodsGroup = db.goodsGroup;
const Brand = db.brand;

// 1. Get goods group name for current goods
exports.getGoodsGroupName = (req, res) => {
  const id = req.params.id;

  db.sequelize.query(`SELECT gg.name FROM goodsgroups gg LEFT JOIN goods g ON gg.id = g.goods_group WHERE g.id = ${id}`, {
    type: QueryTypes.SELECT,
  })
    .then(result => {
      res.send({ name: `${result[0] ? result[0].name : 'NO_NAME_ERROR'}` });
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while getting goodsgroup name."
      });
    });
};

// 2. Get whole goods group record for current goods (named replacements)
exports.getGoodsGroup = (req, res) => {
  const id = req.params.id;

  db.sequelize.query('SELECT gg.* FROM goodsgroups gg LEFT JOIN goods g ON gg.id = g.goods_group WHERE g.id = :id', {
    model: GoodsGroup,
    mapToModel: true,
    replacements: { id: id },
    type: QueryTypes.SELECT,
  })
    .then(result => {
      res.send(result[0] || {});
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while getting goodsgroup."
      });
    });
};

// 3. Get brand of current goods (positional replacements)
exports.getBrand = (req, res) => {
  const id = req.params.id;

  db.sequelize.query('SELECT b.* FROM brands b JOIN goods g ON b.id = g.brand_id WHERE g.id = ?', {
    model: Brand,
    mapToModel: true,
    replacements: [id],
    type: QueryTypes.SELECT,
  })
    .then(result => {
      res.send(result[0] || {});
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while getting brand."
      });
    });
};

// 4. Get the latest price of current goods
exports.getCurrentPrice = (req, res) => {
  const id = req.params.id;

  db.sequelize.query(
    'SELECT g.name, plg.price, pl.category, pl.date ' +
    'FROM pricelistgoods plg ' +
    'JOIN pricelists pl ON pl.id = plg.price_list ' +
    'JOIN goods g ON g.id = plg.goods ' +
    'WHERE plg.goods = :id ' +
    'ORDER BY pl.date DESC LIMIT 1', {
    replacements: { id: id },
    type: QueryTypes.SELECT,
  })
    .then(result => {
      if (result.length) res.send(result[0]);
      else res.status(404).send({ message: `Price for goods id=${id} not found.` });
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while getting price."
      });
    });
};

// 5. Find goods by sport type: /api/goods/search/bysport?sport=футбол
exports.findBySport = (req, res) => {
  const sport = req.query.sport || '';

  db.sequelize.query('SELECT g.* FROM goods g WHERE g.sport_type ILIKE :sport ORDER BY g.name', {
    model: Goods,
    mapToModel: true,
    replacements: { sport: `%${sport}%` },
    type: QueryTypes.SELECT,
  })
    .then(result => {
      res.send(result);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while searching goods."
      });
    });
};

// ===== ЛР13: постраничная выгрузка =====
// GET /api/goods/paged?page=1&size=10
exports.findAllPaged = async (req, res) => {
  const page = parseInt(req.query.page) || 1;   // Default to page 1
  const size = parseInt(req.query.size) || 10;  // Default to 10 items per page

  const offset = (page - 1) * size;

  try {
    const { count, rows } = await Goods.findAndCountAll({
      limit: size,
      offset: offset,
      order: [['id', 'ASC']],
    });

    res.json({
      totalItems: count,
      totalPages: Math.ceil(count / size),
      currentPage: page,
      items: rows,
    });
  } catch (error) {
    console.error('Error fetching items:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};
