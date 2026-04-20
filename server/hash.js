const bcrypt = require("bcryptjs");

const hash = bcrypt.hashSync("khaled/ibtissem/2026", 8);
console.log(hash);