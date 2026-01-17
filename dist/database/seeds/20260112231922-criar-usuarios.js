"use strict";'use strict';

const bcrypt = require('bcryptjs');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface) {

    await queryInterface.bulkInsert('users', [
      {
        nome: 'Gabriel',
        email: 'gabriel@email.com',
        password_hash: await bcrypt.hash('123456', 8),
        created_at: new Date(),
        updated_at: new Date()
      },

      {
        nome: 'Gabriel 2',
        email: 'gabriel2@email.com',
        password_hash: await bcrypt.hash('654321', 8),
        created_at: new Date(),
        updated_at: new Date()
      },

      {
        nome: 'Gabriel 3',
        email: 'gabriel3@email.com',
        password_hash: await bcrypt.hash('6548968874652', 8),
        created_at: new Date(),
        updated_at: new Date()
      }
    ],
    {}
    );
  },

  async down () {

  }
};
