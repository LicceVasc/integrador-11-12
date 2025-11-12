import { DataTypes } from "sequelize";
import { conn } from "../config/sequelize.js";
import chefsModel from "../chefs/chefsModel.js"; 

const funcionariosModel = conn.define("funcionarios", {
  nome: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  senha: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  chef_id: {
  type: DataTypes.INTEGER,
  allowNull: false,
  references: {
    model: chefsModel,
    key: "id",
  },
},
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  },
 {
  tableName: "funcionarios",
  updatedAt: "updated_at",
  createdAt: "created_at",
});

export default funcionariosModel;