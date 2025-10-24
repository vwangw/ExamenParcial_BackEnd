import axios from "axios"
import cors from "cors"
import express, {type Request, type Response} from "express"

type LD = {
id: number
filmName: string
rotationType: "CAV" | "CLV",
region: string,
lengthMinutes: number,
videoFormat: "NTSC" | "PAL"
}

let discos:LD[] = [
    {
        id: 1,
        filmName: "sada",
        rotationType: "CAV",
        region: "aswd",
        lengthMinutes: 10,
        videoFormat: "PAL"
    },
    {
        id: 2,
        filmName: "ADUH",
        rotationType: "CLV",
        region: "MKS",
        lengthMinutes: 50,
        videoFormat: "NTSC"
    }
]

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

app.get("/ld",(req:Request, res:Response)=>{
    res.status(200).json(discos)
});

app.get("/ld/:id",(req:Request, res:Response)=>{
    try{
    const realId = Number(req.params.id);
    const wantedLD = discos.find((p)=>p.id===realId);

    res.status(200).json(wantedLD);
    }catch(err:any){
        res.status(500).json({message: "Disco no encontrado"})
    }
});

app.post("/ld", (req:Request, res:Response)=>{
    try{
        const newLD = {
            id: Date.now(),
            ...req.body,
        };
        if(req.body.rotationType !== "CAV" && req.body.rotationType !== "CLV"){
            return res.status(500).json({error:"rotationType invalid"})
        };
        if(req.body.videoFormat !== "NTSC" && req.body.videoFormat !== "PAL"){
            return res.status(500).json({error:"videoFormat invalid"})
        }
        discos.push(newLD);
        res.status(201).json(newLD);
    }catch(err:any){
        res.status(500).json({error:"LD not created"})
    }
})

app.delete("/ld/:id",(req:Request,res:Response)=>{
    try{
        const realId = Number(req.params.id);
        const exists = discos.some((p)=>p.id===realId);

        if(!exists){
            return res.status(404).json({ error: "LD not found" });
        }
        discos=discos.filter((p)=>p.id!==realId);
        res.status(201).json({message:"LD deleted"})
    }catch(err:any){
        res.status(500).json({error:"LD not created"})
    }
})

const testApi = () =>{
    getLD();
    postTeam("sadwh", "CAV", "asdaw", 50, "NTSC");
    getLD();
    deleteLD(discos.at(discos.length-1)!.id);
    getLD();
}

const getLD = async()=>{
    const discos = await axios.get<LD[]>("http://localhost:3000/ld");

    console.log(discos.data);
}

const postTeam = async (filmName:string, rotationType:string, region:string, lengthMinutes:number, videoFormat:string) =>{
    const discos = await axios.post<LD>(`http://localhost:3000/ld`,{
        filmName,
        rotationType,
        region,
        lengthMinutes,
        videoFormat
    });

    return {
        filmName,
        rotationType,
        region,
        lengthMinutes,
        videoFormat
    };
}

const deleteLD = async (id:number) => {
    const ldRemoved = await axios.delete<LD>(`http://localhost:3000/ld/${id}`);
    return ldRemoved.data;
}

app.listen(3000, () => console.log("Servidor en http://localhost:3000"));

setTimeout(()=>testApi(), 1000);