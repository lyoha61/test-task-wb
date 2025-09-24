import type { Knex } from "knex";


export async function up(knex: Knex): Promise<void> {
  return knex.schema.createTable('tariffs', table => {
    table.increments('id').primary();
    table.string('box_id').notNullable();
    table.decimal('coef', 5, 2).notNullable();
    table.decimal('price', 10, 2).notNullable();
    table.date('day').notNullable();
    table.unique(['box_id', 'day']);
    table.timestamps(true, true);
  })
}


export async function down(knex: Knex): Promise<void> {
  return knex.schema.dropTableIfExists('tariffs')
}

