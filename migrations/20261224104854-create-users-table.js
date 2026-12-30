'use strict';

/** @type {import('sequelize-cli').Migration} */
export default {
  async up (queryInterface, Sequelize) {
     await queryInterface.createTable('users',{
        id:{
           type:Sequelize.INTEGER,
           allowNull:false,
           autoIncrement:true,
           primaryKey:true,
        },
        role_id:{
           type:Sequelize.INTEGER,
           allowNull:false,
           references:{
              key:"id",
              model:"roles"
           }
        },
        name:{
           type:Sequelize.STRING(255),
           allowNull:false,
        },
        email:{
           type:Sequelize.STRING(255),
           allowNull:false,
           unique:true,
        },
        password:{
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
     await queryInterface.dropTable('users');
  }
};
