const express = require('express');
const { body } = require('express-validator');
const {
  getCertifications,
  createCertification,
  updateCertification,
  deleteCertification,
} = require('../controllers/certificationController');
const { protectAdmin } = require('../middleware/auth');
const { validateRequest } = require('../middleware/validate');

const router = express.Router();

router.get('/', getCertifications);

router.post(
  '/',
  protectAdmin,
  [
    body('title').trim().notEmpty().withMessage('Certification title is required.'),
    body('issuer').trim().notEmpty().withMessage('Issuer is required.'),
    body('issueDate').trim().notEmpty().withMessage('Issue date is required.'),
  ],
  validateRequest,
  createCertification
);

router.put('/:id', protectAdmin, updateCertification);
router.delete('/:id', protectAdmin, deleteCertification);

module.exports = router;
