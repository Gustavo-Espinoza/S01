import app from "./app.js";
import database from "./config/db.js"; 

app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);  
});

