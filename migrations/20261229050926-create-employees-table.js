'use strict';

/** @type {import('sequelize-cli').Migration} */
export default{
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('employees',{
        id:{
            type:Sequelize.INTEGER,
            allowNull:false,
            primaryKey:true,
            autoIncrement:true,
        },
        user_id:{
            type:Sequelize.INTEGER,
            allowNull:false,
            references:{
              model:'users',
              key:"id",
            }
        },
        department_id:{
            type:Sequelize.INTEGER,
            allowNull:false,
            references:{
              model:'departments',
              key:'id',
            }
        },
        employee_code:{
            type:Sequelize.STRING(255),
            allowNull:false,
        },
        designation:{
            type:Sequelize.STRING(255),
            allowNull:false,
        },
        mobile_no:{
            type:Sequelize.STRING(255),
            allowNull:false,
        },
        joining_date:{
            type:Sequelize.DATE,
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
     await queryInterface.dropTable('employees');
  }
};
