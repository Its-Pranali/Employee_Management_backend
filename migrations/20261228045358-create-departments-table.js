'use strict';

/** @type {import('sequelize-cli').Migration} */
export default {
  async up (queryInterface, Sequelize) {
     await queryInterface.createTable('departments',{
        id:{
            type:Sequelize.INTEGER,
            allowNull:false,
            autoIncrement:true,
            primaryKey:true,
        },
        department_name:{
            type:Sequelize.STRING(255),
            allowNull:false,
        },
        description:{
            type:Sequelize.STRING(255),
            allowNull:false,
        },
        status:{
            type:Sequelize.STRING(255),
            allowNull:false,
        },
        created_at:{
            type:Sequelize.DATE,
            allowNull:false,
            defaultValue:Sequelize.literal('CURRENT_TIMESTAMP'),
        },
        updated_at:{
            type:Sequelize.DATE,
            allowNull:false,
            defaultValue:Sequelize.literal('CURRENT_TIMESTAMP'),
        },
     });
  },

  async down (queryInterface, Sequelize) {
     await queryInterface.dropTable('departments');
  }
};
