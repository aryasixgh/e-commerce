import { MigrationInterface, QueryRunner } from "typeorm";

export class AddedStatusColumnInORder1775534590559 implements MigrationInterface {
    name = 'AddedStatusColumnInORder1775534590559'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "temporary_order" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "payment_method" varchar CHECK( "payment_method" IN ('CREDITCARD','DEBITCARD','COD','BANKTRANSFER') ) NOT NULL DEFAULT ('CREDITCARD'), "created_at" date NOT NULL, "sub_total" decimal(10,2) NOT NULL, "status" varchar CHECK( "status" IN ('PENDING','PAID','SHIPPED','DELIVERED','CANCELLED','REFUNDED') ) NOT NULL DEFAULT ('PENDING'))`);
        await queryRunner.query(`INSERT INTO "temporary_order"("id", "payment_method", "created_at", "sub_total") SELECT "id", "payment_method", "created_at", "sub_total" FROM "order"`);
        await queryRunner.query(`DROP TABLE "order"`);
        await queryRunner.query(`ALTER TABLE "temporary_order" RENAME TO "order"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "order" RENAME TO "temporary_order"`);
        await queryRunner.query(`CREATE TABLE "order" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "payment_method" varchar CHECK( "payment_method" IN ('CREDITCARD','DEBITCARD','COD','BANKTRANSFER') ) NOT NULL DEFAULT ('CREDITCARD'), "created_at" date NOT NULL, "sub_total" decimal(10,2) NOT NULL)`);
        await queryRunner.query(`INSERT INTO "order"("id", "payment_method", "created_at", "sub_total") SELECT "id", "payment_method", "created_at", "sub_total" FROM "temporary_order"`);
        await queryRunner.query(`DROP TABLE "temporary_order"`);
    }

}
