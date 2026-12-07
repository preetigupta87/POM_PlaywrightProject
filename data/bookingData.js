function freshData(roomid=1, overrides = {}){
const checkin = new Date();
checkin.setUTCDate(checkin.getUTCDate() + 30 + Math.floor(Math.random() * 3650));
const checkout = new Date(checkin);
checkout.setUTCDate(checkout.getUTCDate() + 2);

return{
roomid,
    firstname: 'Riya',
    lastname: 'Sharma',
    depositpaid: true,
    bookingdates: {
      checkin: checkin.toISOString().slice(0, 10),
      checkout: checkout.toISOString().slice(0, 10),
    },
...overrides,

};}

function UpdatedData(roomid=1, overrides = {}){
return{

firstname: `UpdatedRiya_${Date.now()}`,
lastname: 'Verma',
...overrides,
}}

module.exports ={freshData, UpdatedData};