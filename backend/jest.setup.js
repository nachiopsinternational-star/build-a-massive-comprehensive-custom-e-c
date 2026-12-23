require('dotenv').config();

// Load environment variables before Prisma initialization
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

module.exports = prisma;
require('dotenv').config();