import { DataTypes,Model,Optional } from "sequelize";
import sequelize from "../config/database";

class Products extends Model{}

Products.init({
    id_Products:{
        type:DataTypes.INTEGER,
        autoIncrement : true,
        primaryKey:true,
    },
    product:{
        type:DataTypes.STRING,
        allowNull: false,
    },
    description:{
        type:DataTypes.STRING,
        allowNull: false,
    },
    stock:{
        type:DataTypes.INTEGER,
        allowNull:false,
    },
    price:{
        type:DataTypes.FLOAT,
        allowNull: false,
    }
},{
    sequelize,
    modelName:'Products',
    tableName:'User',
    timestamps:true,
});

export default Products;
