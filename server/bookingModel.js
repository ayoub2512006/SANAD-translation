
const db = require("./db");

exports.createBooking = async(data)=>{
const {name,phone,service,language,date,time,notes}=data;

const result = await db.query(
`INSERT INTO bookings
(name,phone,service,language,date,time,notes)
VALUES($1,$2,$3,$4,$5,$6,$7)
RETURNING *`,
[name,phone,service,language,date,time,notes]
);

return result.rows[0];
};