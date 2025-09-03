import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import mongoose from "mongoose"

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URL)
    .then(()=>console.log("Conectado a mongoDB"))
    .catch(err=> console.log("Error de coneccion a mongoDB :",err));

const ofertasSchema = new mongoose.Schema({
    "Nombre_del_producto":{type:String,required:true},
    "Precio_de_venta":{type:Number,required:true},
    "Municipio":{type:String,required:true},
    "Nombre_del_contacto":{type:String,required:true},
    "Celular":{type:Number,required:true}
});

const OFERTA = mongoose.model("Oferta",ofertasSchema);







app.get("/api/ofertas",async(req,res)=>{
    const ofertas = await OFERTA.find();
    res.json(ofertas)
});
app.get("/api/ofertas/:id",async(req,res)=>{
    const ofertas = await OFERTA.findById(req.params.id);
    res.json(ofertas)
});
app.post("/api/ofertas", async (req, res) => {
    try {
        const nuevaOferta = new OFERTA(req.body);
        await nuevaOferta.save();
        res.status(201).json(nuevaOferta);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});


app.put("/api/ofertas/:id",async(req,res)=>{
    const actualizarOferta = await OFERTA.findByIdAndUpdate
    (req.params.id,req.body,{new:true});
    res.status(201).json(actualizarOferta)
});

app.delete("/api/ofertas/:id", async (req, res) => {
    try {
        await OFERTA.findByIdAndDelete(req.params.id);
        res.status(204).end();
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});








app.listen(process.env.PORT,()=>{
    console.log(`Servidor ejecutandose en : http://localhost:${process.env.PORT}`)
})