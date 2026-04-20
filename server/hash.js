const bcrypt = require("bcryptjs");

const hash = bcrypt.hashSync("khaled/ibtissem/2027", 8);
console.log(hash);