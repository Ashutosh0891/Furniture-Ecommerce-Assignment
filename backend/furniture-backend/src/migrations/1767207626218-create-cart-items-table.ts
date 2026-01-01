import {
  MigrationInterface,
  QueryRunner,
  Table,
  TableForeignKey,
} from 'typeorm';

export class CreateCartItemsTable1767207626218 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'cart_items',
        columns: [
          {
            name: 'id',
            type: 'int',
            isPrimary: true,
            isGenerated: true,
            generationStrategy: 'increment',
          },
          {
            name: 'cartId',
            type: 'int',
            isNullable: false,
          },
          {
            name: 'furnitureId',
            type: 'int',
            isNullable: false,
          },
          {
            name: 'quantity',
            type: 'int',
            isNullable: false,
          },
          {
            name: 'createdAt',
            type: 'timestamptz',
            default: 'CURRENT_TIMESTAMP',
          },
          {
            name: 'updatedAt',
            type: 'timestamptz',
            default: 'CURRENT_TIMESTAMP',
          },
        ],
      }),
    );

    await queryRunner.createForeignKey(
      'cart_items',
      new TableForeignKey({
        columnNames: ['cartId'],
        referencedTableName: 'carts',
        referencedColumnNames: ['id'],
        onDelete: 'CASCADE',
      }),
    );

    await queryRunner.createForeignKey(
      'cart_items',
      new TableForeignKey({
        columnNames: ['furnitureId'],
        referencedTableName: 'furniture',
        referencedColumnNames: ['id'],
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    const table = await queryRunner.getTable('cart_items');

    if (table) {
      const cartFk = table.foreignKeys.find(
        (fk) =>
          fk.columnNames.indexOf('cartId') !== -1 &&
          fk.referencedTableName === 'carts',
      );

      if (cartFk) {
        await queryRunner.dropForeignKey('cart_items', cartFk);
      }

      const furnitureFk = table.foreignKeys.find(
        (fk) =>
          fk.columnNames.indexOf('furnitureId') !== -1 &&
          fk.referencedTableName === 'furniture',
      );

      if (furnitureFk) {
        await queryRunner.dropForeignKey('cart_items', furnitureFk);
      }
    }

    await queryRunner.dropTable('cart_items');
  }
}
