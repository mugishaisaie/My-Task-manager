const express = require('express');
const cors = require('cors')


const app = express();
const PORT = process.env.PORT || 3000;

// middleware

app.use(cors())

// parses json body content
app.use(express.json()); 



app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
})