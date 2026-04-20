
const bookingModel = require("./bookingModel");

exports.create = async(req,res)=>{
try{
const booking = await bookingModel.createBooking(req.body);
res.json(booking);
}catch(err){
res.status(500).json({error:err.message});
}
};
