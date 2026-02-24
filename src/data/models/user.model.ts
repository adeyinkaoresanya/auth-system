import {Table, Column, Model, DataType, PrimaryKey, AutoIncrement, Unique, CreatedAt} from 'sequelize-typescript';
import { Length, IsEmail} from 'class-validator';



@Table({ tableName: 'users' })
export class User extends Model {
    @PrimaryKey
    @AutoIncrement
    @Column(DataType.INTEGER)
    declare id: number;

    @Unique
    @IsEmail()
    @Column(DataType.STRING)
    declare email: string;

    @Length(6, 100)
    @Column(DataType.STRING)
    declare password: string;

    @CreatedAt
    @Column(DataType.DATE)
    declare createdAt: Date;
}



    