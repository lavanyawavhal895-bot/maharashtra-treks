const express=require('express');
const bodyParser=require('body-parser');
const mysql=require('mysql2/promise');
const app=express();
app.use(bodyParser.json());
app.use(express.static('public')); // your html/css in public folder

// DB connection
const pool=mysql.createPool({
  host:'localhost',
  user:'root',
  password:'yourpass',
  database:'trekdb'
});

app.post('/api/bookings',async(req,res)=>{
  const {trek_name,name,email,phone,address,pickup_location,members,start_city,trek_date}=req.body;
  try{
    // find trek_id
    const [treks]=await pool.query('SELECT id FROM treks WHERE name=?',[trek_name]);
    let trek_id;
    if(treks.length===0){
      const [ins]=await pool.query('INSERT INTO treks(name) VALUES(?)',[trek_name]);
      trek_id=ins.insertId;
    } else trek_id=treks[0].id;

    // check capacity
    const [rows]=await pool.query(
      'SELECT SUM(members) as total FROM bookings WHERE trek_id=? AND trek_date=? AND start_city=?',
      [trek_id,trek_date,start_city]
    );
    const total=rows[0].total||0;
    if(total+parseInt(members)>20){
      return res.status(400).send('Sorry, this trek from '+start_city+' on '+trek_date+' is full.');
    }

    await pool.query(
      'INSERT INTO bookings(trek_id,trek_date,start_city,name,email,phone,address,pickup_location,members) VALUES (?,?,?,?,?,?,?,?,?)',
      [trek_id,trek_date,start_city,name,email,phone,address,pickup_location,members]
    );
    res.send('Booking confirmed for '+trek_name+' on '+trek_date+' from '+start_city+'.');
  }catch(err){
    console.error(err);
    res.status(500).send('Server error');
  }
});

app.listen(3000,()=>console.log('Server running on http://localhost:3000'));
