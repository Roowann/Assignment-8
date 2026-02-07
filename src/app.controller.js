import express from 'express';
import checkConnection from './DB/connectionDB.js';
import noteRouter from './Modules/Notes/note.controller.js';
import userRouter from './Modules/users/user.controller.js';
const app = express();
const PORT = 3000;


const bootstrap=()=>{
    
    app.use(express.json());
    
    checkConnection()
    
    
    app.get('/', (req, res) => {
        res.send('Server is running');});

    app.use("/users",userRouter)
    
    app.use("/notes",noteRouter)

    app.get("{/*demo}",(req,res,next)=>{
        res.status(404).json({message:`URL ${req.originalUrl} NOT FOUND`})

    })    
       
        
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);});
}





export default bootstrap