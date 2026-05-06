import { BeforeInsert, BeforeUpdate, Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Product } from '../../products/entities/product.entity';
import { ApiProperty } from "@nestjs/swagger";

@Entity('users')
export class User {

    @ApiProperty({
        example: 'e16e000e-115a-449b-9861-1c5218d6e32c',
        description: 'User ID',
        uniqueItems: true
    })
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @ApiProperty({
        example: 'test@google.com',
        description: 'User email',
        uniqueItems: true
    })
    @Column('text', {
        unique: true,
    })
    email!: string;

    @Column('text',{
        select: false
    })
    password!: string;

    @ApiProperty({
        example: 'John Doe',
        description: 'User full name'
    })
    @Column('text')
    fullName!: string;

    @ApiProperty({
        example: true,
        description: 'Is user active?',
        default: true
    })
    @Column('bool', {
        default: true
    })
    isActive!: boolean;

    @ApiProperty({
        example: ['user'],
        description: 'User roles',
        default: ['user']
    })
    @Column('text', {
        array: true,
        default: ['user']
    })
    roles!: string[];

    @OneToMany(
        ()=> Product,
        (product)=>product.user
    )
    product!: Product;

    @BeforeInsert()
    @BeforeUpdate()
    checkFieldsBeforeInsert() {
        this.email = this.email.toLowerCase().trim();
    }

}
