const express = require('express');
const router = express.Router();
const controller = require('../controllers/productController');

router.get('/', controller.getAll);
router.get('/:id', controller.getById);

// Require admin for create/update/delete
function requireAdmin(req, res, next) {
	if (!req.user || !req.user.isAdmin) return res.status(403).json({ error: 'Admin access required' });
	next();
}

router.post('/', requireAdmin, controller.create);
router.put('/:id', requireAdmin, controller.update);
router.delete('/:id', requireAdmin, controller.remove);

module.exports = router;
