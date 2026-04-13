import { MigrationInterface, QueryRunner } from "typeorm";

export class AddedCreatedAtInProduct1775406388755 implements MigrationInterface {
    name = 'AddedCreatedAtInProduct1775406388755'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "temporary_product" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "price" decimal(10,2) NOT NULL, "name" varchar NOT NULL, "description" varchar NOT NULL, "image_url" varchar NOT NULL, "stock_quantity" integer NOT NULL, "deleted" boolean NOT NULL, "sub_category" integer, "created_at" date NOT NULL, CONSTRAINT "FK_edded6174810019eb9dbe64cb35" FOREIGN KEY ("sub_category") REFERENCES "sub_category" ("id") ON DELETE NO ACTION ON UPDATE NO ACTION)`);
        await queryRunner.query(`INSERT INTO "temporary_product"("id", "price", "name", "description", "image_url", "stock_quantity", "deleted", "sub_category") SELECT "id", "price", "name", "description", "image_url", "stock_quantity", "deleted", "sub_category" FROM "product"`);
        await queryRunner.query(`DROP TABLE "product"`);
        await queryRunner.query(`ALTER TABLE "temporary_product" RENAME TO "product"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "product" RENAME TO "temporary_product"`);
        await queryRunner.query(`CREATE TABLE "product" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "price" decimal(10,2) NOT NULL, "name" varchar NOT NULL, "description" varchar NOT NULL, "image_url" varchar NOT NULL, "stock_quantity" integer NOT NULL, "deleted" boolean NOT NULL, "sub_category" integer, CONSTRAINT "FK_edded6174810019eb9dbe64cb35" FOREIGN KEY ("sub_category") REFERENCES "sub_category" ("id") ON DELETE NO ACTION ON UPDATE NO ACTION)`);
        await queryRunner.query(`INSERT INTO "product"("id", "price", "name", "description", "image_url", "stock_quantity", "deleted", "sub_category") SELECT "id", "price", "name", "description", "image_url", "stock_quantity", "deleted", "sub_category" FROM "temporary_product"`);
        await queryRunner.query(`DROP TABLE "temporary_product"`);
    }

}
