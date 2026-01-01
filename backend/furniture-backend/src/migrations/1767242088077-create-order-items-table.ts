import {
  MigrationInterface,
  QueryRunner,
  Table,
  TableForeignKey,
} from 'typeorm';

export class CreateOrderItemsTable1767242088077 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'order_items',
        columns: [
          {
            name: 'id',
            type: 'int',
            isPrimary: true,
            isGenerated: true,
            generationStrategy: 'increment',
          },
          {
            name: 'orderId',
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
            name: 'priceAtPurchase',
            type: 'int',
            isNullable: false,
          },
          {
            name: 'createdAt',
            type: 'timestamptz',
            default: 'CURRENT_TIMESTAMP',
          },
        ],
      }),
    );

    await queryRunner.createForeignKey(
      'order_items',
      new TableForeignKey({
        columnNames: ['orderId'],
        referencedTableName: 'orders',
        referencedColumnNames: ['id'],
        onDelete: 'CASCADE',
      }),
    );

    await queryRunner.createForeignKey(
      'order_items',
      new TableForeignKey({
        columnNames: ['furnitureId'],
        referencedTableName: 'furniture',
        referencedColumnNames: ['id'],
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    const table = await queryRunner.getTable('order_items');

    if (table) {
      const orderFk = table.foreignKeys.find(
        (fk) => fk.columnNames.indexOf('orderId') !== -1,
      );

      if (orderFk) {
        await queryRunner.dropForeignKey('order_items', orderFk);
      }

      const furnitureFk = table.foreignKeys.find(
        (fk) => fk.columnNames.indexOf('furnitureId') !== -1,
      );

      if (furnitureFk) {
        await queryRunner.dropForeignKey('order_items', furnitureFk);
      }
    }

    await queryRunner.dropTable('order_items');
  }
}
