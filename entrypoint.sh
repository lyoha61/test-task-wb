#!/bin/sh

until npx knex migrate:latest --env prod --knexfile ./dist/knexfile.js; do 
	echo "Waiting for database..."
	sleep 2
done

npm run start